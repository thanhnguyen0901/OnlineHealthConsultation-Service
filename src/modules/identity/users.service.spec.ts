import { BadRequestException } from '@nestjs/common';
import { Role } from '@prisma/client';

import { UsersService } from './users.service';

const createUsersService = () => {
  const tx: any = {
    user: {
      create: jest.fn(async ({ data }) => ({ ...data })),
    },
    patientProfile: {
      create: jest.fn(async ({ data }) => ({ ...data })),
    },
    doctorProfile: {
      create: jest.fn(async ({ data }) => ({ ...data })),
    },
    doctorSpecialty: {
      create: jest.fn(async ({ data }) => ({ ...data })),
    },
  };

  const prisma: any = {
    user: {
      findUnique: jest.fn().mockResolvedValue(null),
    },
    auditLog: {
      create: jest.fn().mockResolvedValue({}),
    },
    $transaction: jest.fn(async (cb: (client: any) => Promise<any>) => cb(tx)),
  };

  return {
    service: new UsersService(prisma),
    prisma,
    tx,
  };
};

describe('UsersService public registration & admin user creation', () => {
  it('registers a patient account and creates a patient profile', async () => {
    const { service, tx } = createUsersService();

    const user = await service.createUser({
      email: 'patient.new@example.com',
      password: 'Password123',
      firstName: 'An',
      lastName: 'Nguyen',
    });

    expect(user.role).toBe(Role.PATIENT);
    expect(tx.user.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          email: 'patient.new@example.com',
          role: Role.PATIENT,
        }),
      }),
    );
    expect(tx.patientProfile.create).toHaveBeenCalledTimes(1);
    expect(tx.doctorProfile.create).not.toHaveBeenCalled();
  });

  it('rejects public registration when role is DOCTOR or ADMIN', async () => {
    const { service, tx } = createUsersService();

    await expect(
      service.createUser({
        email: 'doc@example.com',
        password: 'Password123',
        firstName: 'Binh',
        lastName: 'Tran',
        role: Role.DOCTOR,
      }),
    ).rejects.toThrow(BadRequestException);

    await expect(
      service.createUser({
        email: 'admin@example.com',
        password: 'Password123',
        firstName: 'Admin',
        lastName: 'User',
        role: Role.ADMIN,
      }),
    ).rejects.toThrow(BadRequestException);

    expect(tx.user.create).not.toHaveBeenCalled();
  });

  it('allows admin to create a doctor account with specialty', async () => {
    const { service, tx, prisma } = createUsersService();

    const created = await service.createUserByAdmin('admin-1', {
      email: 'doctor.new@example.com',
      password: 'Password123',
      firstName: 'Chi',
      lastName: 'Le',
      role: Role.DOCTOR,
      specialtyId: '11111111-1111-4111-8111-111111111111',
    });

    expect(created.role).toBe(Role.DOCTOR);
    expect(tx.doctorProfile.create).toHaveBeenCalledTimes(1);
    expect(tx.doctorSpecialty.create).toHaveBeenCalledTimes(1);
    expect(prisma.auditLog.create).toHaveBeenCalledTimes(1);
  });
});
