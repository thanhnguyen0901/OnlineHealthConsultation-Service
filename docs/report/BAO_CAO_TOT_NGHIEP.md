<!-- Page 1 -->

**BỘ KHOA HỌC VÀ CÔNG NGHỆ**  
**HỌC VIỆN CÔNG NGHỆ BƯU CHÍNH VIỄN THÔNG**  
**KHOA CÔNG NGHỆ THÔNG TIN**

---

<br><br><br>

# BÁO CÁO
## ĐỒ ÁN THỰC TẬP TỐT NGHIỆP

<br>

### Đề tài:
## THIẾT KẾ VÀ XÂY DỰNG HỆ THỐNG HỖ TRỢ TƯ VẤN SỨC KHỎE VÀ QUẢN LÝ LỊCH HẸN TRỰC TUYẾN

<br><br>

**Giảng viên hướng dẫn: Thầy ThS. Bùi Tiến Đức**

**Thực hiện bởi nhóm sinh viên, bao gồm:**
1. **Nguyễn Việt Thanh** – K23DTCN436 `<Trưởng nhóm>`
2. **Trần Long Đại** – K23DTCN271 `<Thành viên>`
3. **Vũ Hải Minh** – K23DTVT066 `<Thành viên>`

<br><br><br>

**TP.HCM, tháng ...... /2026**

---

<!-- Page 2 -->

## LỜI CẢM ƠN

Nhóm chúng em xin gửi lời cảm ơn chân thành đến Ban Giám đốc Học viện Công nghệ Bưu chính Viễn thông và các thầy cô Khoa Công nghệ Thông tin đã tạo điều kiện học tập, cung cấp nền tảng kiến thức và môi trường thực hành quý báu trong suốt quá trình học tập, làm hành trang để chúng em thực hiện đợt thực tập tốt nghiệp này.

Nhóm xin bày tỏ lòng biết ơn sâu sắc tới **thầy ThS. Bùi Tiến Đức** – giảng viên hướng dẫn đã tận tình định hướng đề tài, góp ý trong quá trình phân tích yêu cầu, thiết kế kiến trúc hệ thống, xây dựng chương trình, kiểm thử và chỉ ra những điểm cần hoàn thiện để nhóm kịp thời rà soát báo cáo.

Cuối cùng, xin cảm ơn các thành viên trong nhóm đã chủ động phối hợp, phân chia công việc và hỗ trợ lẫn nhau để hoàn thành đề tài đúng tiến độ. Do thời gian và kiến thức còn hạn chế, báo cáo không tránh khỏi những thiếu sót. Chúng em rất mong nhận được ý kiến đóng góp của quý thầy cô để sản phẩm và báo cáo được hoàn thiện hơn.

Chúng em xin chân thành cảm ơn!

**Nhóm sinh viên thực hiện**  
*Nguyễn Việt Thanh – Trần Long Đại – Vũ Hải Minh*

---

<!-- Page 3 -->

# NHẬN XÉT CỦA GIẢNG VIÊN HƯỚNG DẪN

........................................................................................................................................................................................................
........................................................................................................................................................................................................
........................................................................................................................................................................................................
........................................................................................................................................................................................................
........................................................................................................................................................................................................
........................................................................................................................................................................................................
........................................................................................................................................................................................................
........................................................................................................................................................................................................
........................................................................................................................................................................................................
........................................................................................................................................................................................................
........................................................................................................................................................................................................
........................................................................................................................................................................................................

**Điểm:** ...................................... *(Bằng chữ: ..............................................................)*

*TP.HCM, ngày ...... tháng ...... năm 2026*  
**Giảng viên hướng dẫn**  
*(Ký và ghi rõ họ tên)*

---

<!-- Page 4 -->

# MỤC LỤC

| Mục | Trang |
|---|---|
| **MỞ ĐẦU** | **6** |
| 1. Lý do chọn đề tài | 6 |
| 2. Mục tiêu của đề tài | 6 |
| 3. Đối tượng và phạm vi nghiên cứu | 6 |
| 4. Phương pháp thực hiện | 7 |
| 5. Bố cục báo cáo | 7 |
| **CHƯƠNG 1. TỔNG QUAN VỀ ĐỀ TÀI** | **8** |
| 1.1. Nhiệm vụ được giao | 8 |
| 1.2. Tổ chức nhóm và phân công công việc | 8 |
| 1.3. Kế hoạch và tiến độ thực hiện | 9 |
| 1.4. Môi trường và công cụ sử dụng | 9 |
| **CHƯƠNG 2. CƠ SỞ LÝ THUYẾT VÀ CÔNG NGHỆ** | **10** |
| 2.1. Công nghệ frontend (React, TypeScript, Redux Toolkit, Tailwind CSS) | 10 |
| 2.2. Công nghệ backend (NestJS, Node.js, Modular Monolith) | 10 |
| 2.3. Cơ sở dữ liệu và truy cập dữ liệu (PostgreSQL, Prisma ORM) | 11 |
| 2.4. Xác thực và phân quyền (JWT, bcrypt, RBAC) | 11 |
| 2.5. Các kỹ thuật hỗ trợ (Socket.IO, Transaction, Outbox Pattern) | 12 |
| 2.6. Công cụ kiểm thử (Jest, Playwright) | 12 |
| 2.7. Bảng tổng hợp công nghệ sử dụng | 13 |
| **CHƯƠNG 3. PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG** | **14** |
| 3.1. Phân tích yêu cầu | 14 |
| 3.1.1. Mô tả bài toán và đối tượng sử dụng | 14 |
| 3.1.2. Yêu cầu chức năng theo nhóm | 14 |
| 3.1.3. Yêu cầu phi chức năng và quy tắc nghiệp vụ | 15 |
| 3.2. Sơ đồ Use Case và luồng hoạt động tổng quát | 16 |
| 3.3. Kiến trúc tổng thể hệ thống | 17 |
| 3.4. Thiết kế cơ sở dữ liệu (ERD) | 18 |
| 3.5. Thiết kế các luồng xử lý chính | 19 |
| 3.5.1. Luồng đăng nhập và xác thực | 19 |
| 3.5.2. Luồng đặt lịch tư vấn và chống trùng lịch | 19 |
| 3.5.3. Luồng tư vấn trực tuyến, kê đơn thuốc và thông báo | 20 |
| **CHƯƠNG 4. CÀI ĐẶT, THỬ NGHIỆM VÀ ĐÁNH GIÁ** | **21** |
| 4.1. Tổ chức mã nguồn dự án | 21 |
| 4.2. Cài đặt các phân hệ chức năng chính | 22 |
| 4.2.1. Xác thực, phân quyền và hồ sơ người dùng | 22 |
| 4.2.2. Tra cứu chuyên khoa, bác sĩ và đặt lịch hẹn | 23 |
| 4.2.3. Phòng tư vấn trực tuyến thời gian thực | 24 |
| 4.2.4. Kết quả tư vấn, đơn thuốc và đánh giá | 25 |
| 4.2.5. Quản trị, kiểm duyệt nội dung và thống kê báo cáo | 26 |
| 4.3. Kết quả kiểm thử hệ thống | 27 |
| 4.3.1. Phương pháp và các ca kiểm thử tiêu biểu | 27 |
| 4.3.2. Kết quả kiểm thử backend bằng Jest | 28 |
| 4.3.3. Kết quả kiểm thử E2E bằng Playwright | 28 |
| 4.3.4. Mức độ bao phủ yêu cầu và giới hạn kiểm thử | 29 |
| 4.4. Đánh giá hệ thống | 30 |
| 4.4.1. Ưu điểm | 30 |
| 4.4.2. Hạn chế | 30 |
| **KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN** | **31** |
| 1. Kết quả đạt được | 31 |
| 2. Bài học kinh nghiệm | 31 |
| 3. Hướng phát triển | 32 |
| **TÀI LIỆU THAM KHẢO** | **33** |
| **PHỤ LỤC: HƯỚNG DẪN CÀI ĐẶT VÀ VẬN HÀNH** | **34** |

---

<!-- Page 5 -->

# DANH MỤC HÌNH VẼ

| Số hiệu | Tên hình vẽ | Vị trí |
|---|---|---|
| **Hình 3.1** | Biểu đồ Use Case tổng thể theo các nhóm tác nhân | Trang 16 |
| **Hình 3.2** | Luồng hoạt động tổng quát của hệ thống | Trang 16 |
| **Hình 3.3** | Kiến trúc tổng thể của hệ thống | Trang 17 |
| **Hình 3.4** | Sơ đồ quan hệ thực thể của hệ thống (ERD) | Trang 18 |
| **Hình 3.5** | Biểu đồ tuần tự đăng nhập người dùng | Trang 19 |
| **Hình 3.6** | Biểu đồ tuần tự đặt lịch tư vấn và chống trùng lịch | Trang 19 |
| **Hình 3.7** | Biểu đồ tuần tự chat realtime trong phiên tư vấn | Trang 20 |
| **Hình 3.8** | Biểu đồ tuần tự tạo đơn thuốc sau tư vấn | Trang 20 |
| **Hình 4.1** | Giao diện tra cứu chuyên khoa và bác sĩ | Trang 23 |
| **Hình 4.2** | Giao diện đặt lịch hẹn trực tuyến | Trang 23 |
| **Hình 4.3** | Giao diện tư vấn trực tuyến và trao đổi tin nhắn | Trang 24 |
| **Hình 4.4** | Giao diện tạo đơn thuốc điện tử sau tư vấn | Trang 25 |
| **Hình 4.5** | Giao diện bảng điều khiển quản trị hệ thống | Trang 26 |

<br>

# DANH MỤC BẢNG BIỂU

| Số hiệu | Tên bảng biểu | Vị trí |
|---|---|---|
| **Bảng 1.1** | Phân công công việc trong nhóm | Trang 8 |
| **Bảng 1.2** | Kế hoạch và tiến độ thực hiện đề tài | Trang 9 |
| **Bảng 1.3** | Môi trường và công cụ phát triển | Trang 9 |
| **Bảng 2.1** | Công nghệ chính sử dụng trong hệ thống | Trang 13 |
| **Bảng 3.1** | Tác nhân và vai trò trong hệ thống | Trang 14 |
| **Bảng 3.2** | Tóm tắt yêu cầu chức năng theo nhóm | Trang 15 |
| **Bảng 3.3** | Vai trò thiết kế của các module backend | Trang 17 |
| **Bảng 3.4** | Nhóm dữ liệu chính của hệ thống | Trang 18 |
| **Bảng 4.1** | Cấu trúc thư mục mã nguồn dự án | Trang 21 |
| **Bảng 4.2** | Bộ ca kiểm thử tiêu biểu | Trang 27 |
| **Bảng 4.3** | Kết quả kiểm thử tổng hợp (Jest, Playwright, build) | Trang 28 |
| **Bảng 4.4** | Mức độ bao phủ yêu cầu SRS | Trang 29 |
| **Bảng 4.5** | Mức độ đáp ứng mục tiêu đề tài | Trang 31 |

<br>

# DANH MỤC CÁC TỪ VIẾT TẮT

| Viết tắt | Diễn giải |
|---|---|
| **API** | Application Programming Interface - giao diện lập trình ứng dụng |
| **DTO** | Data Transfer Object - đối tượng truyền dữ liệu |
| **E2E** | End-to-End - kiểm thử đầu cuối |
| **ERD** | Entity Relationship Diagram - sơ đồ quan hệ thực thể |
| **JWT** | JSON Web Token - cơ chế token xác thực |
| **ORM** | Object Relational Mapping - ánh xạ đối tượng - quan hệ |
| **RBAC** | Role-Based Access Control - kiểm soát truy cập theo vai trò |
| **REST** | Representational State Transfer - phong cách thiết kế API HTTP |
| **SPA** | Single Page Application - ứng dụng web một trang |
| **SRS** | Software Requirements Specification - đặc tả yêu cầu phần mềm |
| **UI** | User Interface - giao diện người dùng |

---

<!-- Page 6 -->

## MỞ ĐẦU

### 1. Lý do chọn đề tài
Trong những năm gần đây, nhu cầu tiếp cận thông tin chăm sóc sức khỏe và đặt lịch tư vấn y tế trực tuyến ngày càng tăng. Người dùng có xu hướng tìm kiếm thông tin bác sĩ, chuyên khoa, thời gian tư vấn phù hợp và mong muốn nhận được phản hồi chuyên môn nhanh chóng hơn thông qua các nền tảng trực tuyến. Bên cạnh đó, việc quản lý lịch hẹn, theo dõi lịch sử tư vấn và nhắc lịch cũng là những nhu cầu thiết thực đối với cả người bệnh và nhân viên y tế.

Trong thực tế, quy trình tìm kiếm bác sĩ, đặt lịch tư vấn và trao đổi thông tin sức khỏe nếu thực hiện rời rạc có thể gây mất thời gian, khó theo dõi và thiếu tính tập trung. Bệnh nhân có thể gặp khó khăn trong việc biết bác sĩ nào phù hợp với chuyên khoa cần tư vấn, thời gian nào còn trống, hoặc lịch sử tư vấn trước đó được lưu ở đâu. Về phía bác sĩ và người quản trị, việc tiếp nhận câu hỏi, quản lý lịch hẹn, theo dõi trạng thái tư vấn và kiểm duyệt nội dung cũng cần một công cụ hỗ trợ có tổ chức.

Xuất phát từ bối cảnh trên, đề tài **“Thiết kế và xây dựng hệ thống hỗ trợ tư vấn sức khỏe và quản lý lịch hẹn trực tuyến”** được lựa chọn nhằm xây dựng một hệ thống web hỗ trợ người dùng tra cứu bác sĩ, đặt lịch tư vấn, gửi câu hỏi sức khỏe, tham gia tư vấn trực tuyến và theo dõi kết quả tư vấn. Hệ thống được định hướng là công cụ hỗ trợ tư vấn và quản lý lịch hẹn, không thay thế cho chẩn đoán y khoa chuyên nghiệp, cấp cứu y tế hoặc việc khám trực tiếp khi cần thiết.

### 2. Mục tiêu của đề tài
Mục tiêu của đề tài là phân tích, thiết kế và xây dựng một ứng dụng web hỗ trợ quy trình tư vấn sức khỏe và quản lý lịch hẹn trực tuyến. Các mục tiêu cụ thể gồm:
- Hỗ trợ tra cứu chuyên khoa, bác sĩ và thông tin công khai trước khi đặt lịch.
- Xây dựng các chức năng cho khách truy cập, bệnh nhân, bác sĩ và quản trị viên, với xác thực và phân quyền phù hợp.
- Kết nối hồ sơ sức khỏe, hỏi đáp, đặt lịch, tư vấn qua chat, kết quả tư vấn, đơn thuốc điện tử cơ bản và đánh giá trong cùng quy trình.
- Cung cấp công cụ quản trị, kiểm duyệt, thông báo, nhắc lịch và thống kê hoạt động.
- Áp dụng các biện pháp bảo vệ dữ liệu, kiểm soát truy cập và kiểm thử các luồng nghiệp vụ chính.

### 3. Đối tượng và phạm vi nghiên cứu
- **Đối tượng nghiên cứu:** Quy trình tư vấn khám bệnh từ xa; kiến trúc ứng dụng web hướng dịch vụ; các công nghệ web thời gian thực và phương pháp kiểm thử phần mềm tự động.
- **Phạm vi hệ thống:**
  - *Chức năng bắt buộc:* Truy cập công khai, quản lý tài khoản và phân quyền, quản lý hồ sơ bệnh nhân và bác sĩ, quản lý chuyên khoa, tìm kiếm bác sĩ, gửi câu hỏi sức khỏe, đặt lịch tư vấn, quản lý lịch hẹn, tư vấn trực tuyến qua chat, ghi nhận kết quả tư vấn, đơn thuốc điện tử cơ bản, đánh giá tư vấn, quản trị hệ thống, kiểm duyệt nội dung, thống kê hoạt động và thông báo nhắc lịch.
  - *Phạm vi giới hạn:* Video ở mức mô phỏng hoặc tích hợp cơ bản trong giao diện; video nâng cao chưa thuộc phạm vi cốt lõi. Đề tài không bao gồm việc chẩn đoán y khoa tự động bằng AI trong môi trường thực tế, không kết nối với hệ thống bệnh viện bên ngoài, không xử lý thanh toán viện phí hoặc tích hợp nhà thuốc, và không phát triển ứng dụng di động độc lập (native mobile app).

---

<!-- Page 7 -->

### 4. Phương pháp thực hiện
Đề tài được thực hiện theo hướng phân tích yêu cầu, thiết kế hệ thống, xây dựng ứng dụng và kiểm thử đánh giá:
- **Xác định yêu cầu và mô hình hóa:** Xác định mục tiêu, phạm vi, tác nhân, Use Case, luồng nghiệp vụ và các yêu cầu chức năng, phi chức năng. Sử dụng UML để xây dựng sơ đồ Use Case, biểu đồ tuần tự và sơ đồ thực thể quan hệ (ERD).
- **Thiết kế và xây dựng ứng dụng:** Hệ thống được thiết kế theo mô hình ứng dụng web có phân quyền (React SPA ở frontend, NestJS ở backend và PostgreSQL làm cơ sở dữ liệu), chia nhỏ chức năng thành các module nghiệp vụ độc lập.
- **Kiểm thử và đánh giá:** Áp dụng phương pháp kiểm thử tự động gồm Jest cho kiểm thử đơn vị/dịch vụ backend và Playwright cho kiểm thử luồng người dùng E2E trên trình duyệt thực tế; lập ma trận truy vết đối chiếu giữa yêu cầu SRS và kết quả thực tế.

### 5. Bố cục báo cáo
Ngoài phần Mở đầu, Kết luận, Tài liệu tham khảo và Phụ lục, báo cáo gồm 4 chương:
- **Chương 1. Tổng quan về đề tài:** Trình bày nhiệm vụ được giao, tổ chức phân công trong nhóm, tiến độ thực hiện và môi trường công cụ sử dụng.
- **Chương 2. Cơ sở lý thuyết và công nghệ:** Trình bày các công nghệ sử dụng ở frontend, backend, cơ sở dữ liệu, xác thực, giao tiếp thời gian thực và công cụ kiểm thử.
- **Chương 3. Phân tích và thiết kế hệ thống:** Trình bày mô tả bài toán, yêu cầu chức năng, phi chức năng, sơ đồ Use Case, kiến trúc tổng thể, thiết kế cơ sở dữ liệu và các biểu đồ tuần tự chính.
- **Chương 4. Cài đặt, thử nghiệm và đánh giá:** Trình bày cấu trúc mã nguồn, hiện thực các màn hình chức năng chính, kết quả kiểm thử Jest và Playwright, mức độ bao phủ yêu cầu cùng đánh giá ưu nhược điểm.

---

<!-- Page 8 -->

## CHƯƠNG 1. TỔNG QUAN VỀ ĐỀ TÀI

### 1.1. Nhiệm vụ được giao
Nhiệm vụ của nhóm trong đợt thực tập tốt nghiệp là khảo sát, thiết kế, xây dựng và kiểm thử hệ thống hỗ trợ tư vấn sức khỏe và quản lý lịch hẹn trực tuyến. Hệ thống cần hoàn thiện quy trình nghiệp vụ từ tra cứu, đặt lịch đến phòng tư vấn và cấp đơn thuốc, đồng thời đảm bảo an toàn dữ liệu, chống xung đột lịch hẹn và kiểm thử tự động các luồng quan trọng.

Các nhiệm vụ cụ thể gồm:
1. Khảo sát nghiệp vụ, xác định đối tượng sử dụng và xây dựng tài liệu đặc tả yêu cầu phần mềm (SRS).
2. Thiết kế kiến trúc hệ thống phân tầng (Client, Application, Data Layer) theo hướng Modular Monolith.
3. Thiết kế cơ sở dữ liệu quan hệ PostgreSQL với Prisma ORM, đảm bảo tính toàn vẹn và chống trùng lịch.
4. Xây dựng dịch vụ backend bằng NestJS cung cấp REST API và WebSocket gateway cho chat thời gian thực.
5. Xây dựng giao diện frontend React SPA với TypeScript, hỗ trợ giao diện responsive theo từng vai trò.
6. Thiết lập bộ kiểm thử tự động: Jest cho backend và Playwright cho kiểm thử giao diện E2E.

### 1.2. Tổ chức nhóm và phân công công việc
Nhóm gồm 03 sinh viên, công việc được phân công cụ thể trong Bảng 1.1.

**_Bảng 1.1. Phân công công việc trong nhóm_**

| Thành viên | MSSV | Vai trò | Công việc chính |
|---|---|---|---|
| **Nguyễn Việt Thanh** | K23DTCN436 | Trưởng nhóm / Backend | - Thiết kế kiến trúc hệ thống tổng thể.<br>- Xây dựng backend (NestJS, Prisma, Identity, RBAC, Appointment).<br>- Viết kiểm thử đơn vị và tích hợp backend bằng Jest. |
| **Trần Long Đại** | K23DTCN271 | Frontend / E2E Test | - Xây dựng giao diện React SPA, TypeScript, Tailwind CSS.<br>- Xử lý tích hợp REST API và Socket.IO client cho phòng tư vấn.<br>- Xây dựng kịch bản và chạy kiểm thử E2E bằng Playwright. |
| **Vũ Hải Minh** | K23DTVT066 | Database / Nghiệp vụ | - Khảo sát yêu cầu SRS, thiết kế CSDL PostgreSQL và ERD.<br>- Xây dựng chức năng hỏi đáp, đơn thuốc, kiểm duyệt và báo cáo.<br>- Lập tài liệu báo cáo, ma trận truy vết yêu cầu kiểm thử. |

---

<!-- Page 9 -->

### 1.3. Kế hoạch và tiến độ thực hiện
Đề tài được thực hiện theo kế hoạch thực tập tốt nghiệp qua các mốc thời gian trong Bảng 1.2.

**_Bảng 1.2. Kế hoạch và tiến độ thực hiện đề tài_**

| Giai đoạn | Nội dung công việc | Thời gian | Kết quả bàn giao |
|:---:|---|:---:|---|
| **1** | Khảo sát đề tài, xác định phạm vi, viết đặc tả yêu cầu SRS | Tuần 1 – Tuần 3 | Tài liệu đặc tả yêu cầu SRS |
| **2** | Thiết kế kiến trúc hệ thống, sơ đồ CSDL (ERD) và biểu đồ tuần tự | Tuần 4 – Tuần 6 | Sơ đồ kiến trúc, CSDL schema, biểu đồ UML |
| **3** | Lập trình Backend API (NestJS), Frontend UI (React) và Socket.IO | Tuần 7 – Tuần 11 | Hệ thống phần mềm hoàn chỉnh các luồng chính |
| **4** | Thiết kế ca kiểm thử, viết mã kiểm thử Jest và Playwright | Tuần 12 – Tuần 14 | Bộ test tự động Jest và Playwright, báo cáo kết quả |
| **5** | Đánh giá hệ thống, sửa lỗi, hoàn thiện tài liệu và quay demo | Tuần 15 – Tuần 16 | Báo cáo hoàn chỉnh, video demo |

### 1.4. Môi trường và công cụ sử dụng
Các công cụ và môi trường phát triển được tổng hợp trong Bảng 1.3.

**_Bảng 1.3. Môi trường và công cụ phát triển_**

| Công cụ | Phiên bản | Mục đích sử dụng |
|---|---|---|
| **Hệ điều hành** | macOS Sonoma / Ubuntu 22.04 | Môi trường lập trình và chạy thử nghiệm |
| **Node.js** | v20 LTS | Môi trường thực thi JavaScript phía máy chủ |
| **PostgreSQL** | v16 (Docker) | Hệ quản trị cơ sở dữ liệu quan hệ |
| **Git & GitHub** | v2.4x | Quản lý phiên bản mã nguồn và phối hợp nhóm |
| **Jest** | v29.7 | Kiểm thử đơn vị và tích hợp dịch vụ backend |
| **Playwright** | v1.40 | Kiểm thử luồng người dùng đầu cuối (E2E) trên trình duyệt |
| **Visual Studio Code** | v1.88 | Soạn thảo mã nguồn TypeScript, SQL và Markdown |
| **Postman** | v10+ | Kiểm tra và gửi yêu cầu thử nghiệm REST API |

---

<!-- Page 10 -->

## CHƯƠNG 2. CƠ SỞ LÝ THUYẾT VÀ CÔNG NGHỆ

### 2.1. Công nghệ frontend
Frontend sử dụng React và TypeScript để xây dựng ứng dụng web một trang (SPA):
- **React 18:** Xây dựng giao diện người dùng dựa trên các thành phần (Component) độc lập. Cơ chế Virtual DOM giúp React chỉ cập nhật những phần tử thực sự thay đổi trên DOM thực, tối ưu hiệu năng hiển thị và tránh tải lại toàn bộ trang.
- **TypeScript:** Bổ sung hệ thống kiểu tĩnh cho JavaScript, giúp phát hiện lỗi sai kiểu dữ liệu ngay trong quá trình biên dịch (compile-time) và hỗ trợ đồng bộ kiểu dữ liệu giữa DTO phía backend và giao diện frontend.
- **Vite:** Hỗ trợ chạy môi trường phát triển và đóng gói ứng dụng. Nhờ tận dụng Native ES Modules của trình duyệt, thời gian khởi động server phát triển và cập nhật module nóng (Hot Module Replacement) diễn ra tức thì.
- **React Router:** Quản lý điều hướng phía client (Client-side routing), phân chia rõ ranh giới giữa khu vực công khai và các route được bảo vệ theo vai trò.
- **Redux Toolkit & Redux Saga:** Quản lý trạng thái ứng dụng tập trung (phiên đăng nhập, dữ liệu người dùng, trạng thái tải) và xử lý các tác vụ bất đồng bộ phức tạp (gọi API, xác thực).
- **Tailwind CSS:** Xây dựng giao diện responsive cho desktop, tablet và trình duyệt trên thiết bị di động bằng các lớp tiện ích có sẵn.

### 2.2. Công nghệ backend
Backend sử dụng Node.js, NestJS và TypeScript theo kiến trúc Modular Monolith:
- **NestJS Framework:** Khung phát triển ứng dụng máy chủ cho Node.js, cung cấp cấu trúc module, bộ điều phối Dependency Injection (DI), Controller tiếp nhận request, Service xử lý nghiệp vụ, Validation Pipe kiểm tra dữ liệu đầu vào và Guard kiểm soát truy cập.
- **Kiến trúc Modular Monolith:** Toàn bộ nghiệp vụ chạy trong một ứng dụng NestJS duy nhất, nhưng được tổ chức thành các module độc lập theo miền chức năng (`Identity`, `Discovery`, `Patient`, `Doctor`, `Specialty`, `Appointment`, `Question`, `Consultation`, `Notification`, `Moderation`, `Reporting`, `Prisma`). Cách thiết kế này vừa giúp phân định rõ ràng trách nhiệm nghiệp vụ, vừa thuận tiện cho việc chia sẻ transaction cơ sở dữ liệu giữa lịch hẹn, tư vấn và thông báo.
- **REST API:** Cung cấp các điểm cuối (endpoints) giao tiếp qua giao thức HTTP với các phương thức chuẩn (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`), trao đổi dữ liệu dưới định dạng JSON có cấu trúc.

---

<!-- Page 11 -->

### 2.3. Cơ sở dữ liệu và truy cập dữ liệu
- **PostgreSQL 16:** Hệ quản trị cơ sở dữ liệu quan hệ chính của hệ thống, hỗ trợ giao dịch ACID, khóa ngoại và chỉ mục. Dữ liệu lưu trữ bao gồm tài khoản, phiên đăng nhập, hồ sơ người dùng, chuyên khoa, câu hỏi, lịch hẹn, phiên tư vấn, tin nhắn, đơn thuốc, đánh giá, outbox và audit log. Cơ chế khóa giao dịch của PostgreSQL là yếu tố then chốt giúp xử lý bài toán chống trùng lịch khám.
- **Prisma ORM:** Lớp truy cập dữ liệu trung gian giữa NestJS và PostgreSQL:
  - *Prisma Schema (`schema.prisma`):* Định nghĩa cấu trúc dữ liệu, quan hệ bảng và các kiểu enum tập trung tại một nơi.
  - *Prisma Client:* Cung cấp các hàm truy vấn có kiểu dữ liệu an toàn (type-safe), tự động phát hiện lỗi sai trường ngay khi viết mã nguồn.
  - *Prisma Migrate:* Quản lý lịch sử thay đổi cấu trúc bảng cơ sở dữ liệu thông qua các tệp di chuyển (migration).

### 2.4. Xác thực và phân quyền
- **Cơ chế xác thực bằng JSON Web Token (JWT):**
  - Hệ thống sử dụng JWT access token có thời hạn ngắn đính kèm trong header `Authorization: Bearer <token>` để xác thực các yêu cầu API.
  - Refresh token được lưu trong cookie `HttpOnly` để duy trì phiên đăng nhập an toàn, hạn chế nguy cơ bị đánh cắp qua tấn công XSS từ JavaScript phía client.
  - Mật khẩu người dùng được băm một chiều bằng thuật toán `bcrypt` trước khi lưu vào cơ sở dữ liệu.
- **Kiểm soát truy cập dựa trên vai trò (RBAC):** Hệ thống phân quyền chặt chẽ theo các vai trò:
  - `GUEST`: Chỉ truy cập các trang công khai (xem chuyên khoa, tra cứu bác sĩ đã duyệt).
  - `PATIENT`: Quản lý hồ sơ cá nhân, đặt lịch khám, gửi câu hỏi, tham gia phòng chat và xem đơn thuốc của chính mình.
  - `DOCTOR`: Quản lý lịch làm việc, nhận/hủy lịch hẹn, tham gia tư vấn, ghi chẩn đoán và kê đơn thuốc.
  - `ADMIN`: Quản lý tài khoản, duyệt hồ sơ bác sĩ, kiểm duyệt nội dung câu hỏi/đánh giá và xem báo cáo thống kê.
- **Kiểm tra quyền sở hữu (Ownership Check):** Bên cạnh RBAC, backend áp dụng kiểm tra quyền sở hữu tại tầng service để đảm bảo bệnh nhân chỉ xem được lịch hẹn và đơn thuốc của chính mình, bác sĩ chỉ chỉnh sửa được lịch hẹn mình phụ trách.

---

<!-- Page 12 -->

### 2.5. Các kỹ thuật hỗ trợ
- **Socket.IO:** Cung cấp kênh chat thời gian thực trong phiên tư vấn trực tuyến giữa bệnh nhân và bác sĩ. Socket.IO thiết lập kết nối WebSocket liên tục, hỗ trợ cơ chế phân phòng (`Rooms`) theo mã cuộc hẹn (`consultation_{id}`), phát sự kiện (`emit`) và tự động kết nối lại khi gián đoạn mạng.
- **Transaction cơ sở dữ liệu:** Được áp dụng trong các nghiệp vụ nhạy cảm như đặt lịch hẹn, đổi lịch và tạo đơn thuốc để đảm bảo dữ liệu luôn nhất quán, không xảy ra tình trạng lưu dở dang khi có lỗi phát sinh.
- **Outbox Pattern:** Lưu sự kiện thông báo vào bảng `OutboxEvent` trong cùng transaction với nghiệp vụ chính (tạo lịch hẹn, trả lời câu hỏi). Một tiến trình nền (`NotificationScheduler`) quét các sự kiện này theo chu kỳ để gửi thông báo và lưu nhật ký vào `NotificationLog`. Cách xử lý này tách biệt luồng nghiệp vụ khỏi kênh gửi ngoài và cho phép thử lại khi kênh gửi gặp sự cố.

### 2.6. Công cụ kiểm thử
- **Jest:** Khung kiểm thử đơn vị và tích hợp dịch vụ backend. Jest hỗ trợ mock Prisma Client và các dependency để kiểm tra độc lập các quy tắc nghiệp vụ tại tầng service như: thuật toán kiểm tra khung giờ khả dụng, xử lý xoay vòng refresh token, cơ chế retry outbox và ghi audit log.
- **Playwright:** Khung kiểm thử tự động toàn trình (E2E) trên trình duyệt Chromium. Playwright chạy các kịch bản người dùng thực tế trên giao diện frontend kết nối với backend và cơ sở dữ liệu PostgreSQL có dữ liệu mẫu (seed data), kiểm tra từ bước đăng nhập, tìm kiếm, đặt lịch cho đến phòng chat và kê đơn.
- **TypeScript Compiler & Build Tools:** Sử dụng lệnh `tsc --noEmit`, `nest build` và `vite build` để kiểm tra kiểu tĩnh và kiểm tra tính hợp lệ của mã nguồn khi đóng gói sản phẩm.

---

<!-- Page 13 -->

### 2.7. Bảng tổng hợp công nghệ sử dụng

**_Bảng 2.1. Công nghệ chính sử dụng trong hệ thống_**

| Thành phần | Công nghệ / Thư viện | Phiên bản | Vai trò kỹ thuật chính |
|---|---|---|---|
| **Frontend** | React | 18.2 | Xây dựng giao diện web ứng dụng trang đơn (SPA) |
| | TypeScript | 5.2 | Đảm bảo an toàn kiểu dữ liệu phía client |
| | Vite | 5.0 | Máy chủ phát triển cục bộ và đóng gói mã nguồn |
| | React Router | 6.22 | Quản lý điều hướng phía client và bảo vệ route |
| | Redux Toolkit & Saga | 2.2 / 1.3 | Quản lý trạng thái toàn cục và xử lý bất đồng bộ |
| | Tailwind CSS | 3.4 | Định dạng giao diện responsive theo các lớp tiện ích |
| | Socket.IO Client | 4.7 | Kết nối WebSocket trao đổi tin nhắn chat thời gian thực |
| **Backend** | Node.js | 20 LTS | Môi trường runtime JavaScript phía máy chủ |
| | NestJS | 10.3 | Bộ khung ứng dụng máy chủ theo kiến trúc Modular Monolith |
| | Passport & JWT | 10.0 | Triển khai xác thực token và kiểm tra phân quyền RBAC |
| | Socket.IO Gateway | 4.7 | Xử lý sự kiện WebSocket và quản lý phòng chat y tế |
| | class-validator | 0.14 | Kiểm tra hợp lệ dữ liệu đầu vào trong các đối tượng DTO |
| **Cơ sở dữ liệu** | PostgreSQL | 16 | Hệ quản trị cơ sở dữ liệu quan hệ chính (ACID) |
| | Prisma ORM | 5.8 | Ánh xạ đối tượng CSDL, quản lý schema và migration |
| **Kiểm thử** | Jest | 29.7 | Kiểm thử đơn vị và tích hợp dịch vụ backend |
| | Playwright | 1.40 | Kiểm thử luồng người dùng đầu cuối (E2E) trên trình duyệt |

---

<!-- Page 14 -->

## CHƯƠNG 3. PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG

### 3.1. Phân tích yêu cầu

#### 3.1.1. Mô tả bài toán và đối tượng sử dụng
Hệ thống hỗ trợ tư vấn sức khỏe và quản lý lịch hẹn trực tuyến được xây dựng nhằm hỗ trợ quy trình kết nối giữa người có nhu cầu tư vấn sức khỏe và bác sĩ trên nền tảng web. Bài toán chính của hệ thống là giúp người dùng tra cứu thông tin bác sĩ, tìm kiếm theo chuyên khoa, đặt lịch tư vấn, gửi câu hỏi sức khỏe, tham gia phiên tư vấn trực tuyến và theo dõi kết quả tư vấn trong một môi trường có kiểm soát truy cập.

Hệ thống phục vụ 4 nhóm tác nhân được mô tả trong Bảng 3.1.

**_Bảng 3.1. Tác nhân và vai trò trong hệ thống_**

| Tác nhân | Vai trò trong hệ thống |
|---|---|
| **Khách truy cập** *(Guest)* | Người dùng chưa đăng nhập; xem trang chủ, danh sách chuyên khoa và thông tin bác sĩ đã được phê duyệt. |
| **Bệnh nhân** *(Patient)* | Người dùng đã đăng nhập; quản lý hồ sơ sức khỏe, đặt lịch hẹn, gửi câu hỏi, tham gia tư vấn trực tuyến, xem đơn thuốc và gửi đánh giá. |
| **Bác sĩ** *(Doctor)* | Nhân viên y tế đã được phê duyệt; quản lý hồ sơ chuyên môn, lịch làm việc, tiếp nhận lịch hẹn, trả lời câu hỏi, thực hiện tư vấn và kê đơn thuốc cơ bản. |
| **Quản trị viên** *(Admin)* | Người quản trị hệ thống; quản lý tài khoản người dùng, phê duyệt hồ sơ bác sĩ, quản lý chuyên khoa, lịch hẹn, kiểm duyệt nội dung và xem thống kê báo cáo. |

#### 3.1.2. Yêu cầu chức năng theo nhóm
Các yêu cầu chức năng chính được phân nhóm theo nghiệp vụ trong Bảng 3.2.

---

<!-- Page 15 -->

**_Bảng 3.2. Tóm tắt yêu cầu chức năng theo nhóm_**

| Nhóm chức năng | Mã Use Case | Tóm tắt yêu cầu nghiệp vụ |
|---|---|---|
| **Tài khoản và phân quyền** | UC-G-05, UC-G-06,<br>UC-P-01, UC-P-02 | Đăng ký, đăng nhập, đăng xuất, làm mới phiên, khôi phục mật khẩu; phân quyền theo vai trò (RBAC) và kiểm tra quyền sở hữu dữ liệu. |
| **Khám phá bác sĩ & chuyên khoa**| UC-G-02, UC-G-03,<br>UC-G-04, UC-A-04 | Xem danh mục chuyên khoa; tìm kiếm bác sĩ theo từ khóa, chuyên khoa, điểm đánh giá; xem hồ sơ chi tiết bác sĩ đã duyệt. |
| **Quản lý hồ sơ y tế** | UC-P-03, UC-D-01,<br>UC-A-01, UC-A-02 | Bệnh nhân cập nhật tiền sử sức khỏe; bác sĩ cấu hình lịch làm việc nhận hẹn; quản trị viên xét duyệt hồ sơ bác sĩ. |
| **Hỏi đáp sức khỏe** | UC-P-07, UC-D-03,<br>UC-D-04, UC-A-06 | Bệnh nhân gửi câu hỏi chung hoặc gửi đích danh bác sĩ; bác sĩ phản hồi câu hỏi; quản trị viên kiểm duyệt câu hỏi/trả lời. |
| **Đặt lịch & quản lý lịch hẹn** | UC-P-08, UC-P-09,<br>UC-D-05, UC-D-06 | Bệnh nhân chọn khung giờ trống đặt lịch; hệ thống chống trùng lịch; bác sĩ xem và xác nhận lịch; quản trị viên theo dõi lịch hẹn. |
| **Tư vấn trực tuyến & đơn thuốc**| UC-P-10, UC-D-07,<br>UC-D-08, UC-D-10 | Trao đổi tin nhắn hai chiều realtime qua Socket.IO; bác sĩ lưu tóm tắt chẩn đoán, tạo đơn thuốc điện tử cơ bản; bệnh nhân xem đơn. |
| **Đánh giá, thông báo & thống kê** | UC-P-14, UC-P-15,<br>UC-A-07, UC-A-08 | Bệnh nhân đánh giá buổi khám hoàn tất; hệ thống lưu sự kiện outbox nhắc lịch; quản trị viên xem dashboard số liệu hoạt động. |

#### 3.1.3. Yêu cầu phi chức năng và quy tắc nghiệp vụ
- **Bảo mật và quyền riêng tư:** Giao tiếp client-server sử dụng HTTPS trên môi trường triển khai. Mật khẩu phải được băm bằng thuật toán an toàn `bcrypt`. Hồ sơ tư vấn và đơn thuốc chỉ được truy cập bởi bệnh nhân sở hữu hồ sơ, bác sĩ phụ trách và quản trị viên được ủy quyền. Các thao tác quản trị và thay đổi trạng thái nhạy cảm được ghi vết qua `AuditLog`.
- **Tính toàn vẹn dữ liệu và chống trùng lịch:** Bệnh nhân chỉ được đặt lịch vào khung giờ còn khả dụng của bác sĩ. Thao tác đặt lịch phải thực thi trong một transaction cơ sở dữ liệu với mức cô lập nghiêm ngặt để ngăn chặn triệt để tình trạng đặt trùng lịch (double booking) khi có nhiều yêu cầu gửi lên đồng thời.
- **Tính sẵn sàng và khả năng mở rộng:** Hệ thống backend tổ chức theo hướng Modular Monolith stateless, xử lý ngoại lệ tập trung. Cơ chế Outbox Pattern tách biệt luồng tạo lịch hẹn khỏi kênh gửi thông báo, tránh gián đoạn dịch vụ khi kênh thông báo bên ngoài gặp lỗi.
- **Tính khả dụng:** Giao diện web hỗ trợ thiết kế đáp ứng (responsive), hiển thị trực quan trên desktop, tablet và mobile browser; các biểu mẫu có kiểm tra hợp lệ dữ liệu rõ ràng.

---

<!-- Page 16 -->

### 3.2. Sơ đồ Use Case và luồng hoạt động tổng quát

[INSERT FIGURE: use-case-overall.png]  
**Hình 3.1. Biểu đồ Use Case tổng thể theo các nhóm tác nhân**

[INSERT FIGURE: system-flow.png]  
**Hình 3.2. Luồng hoạt động tổng quát của hệ thống**

Luồng hoạt động tổng quát bắt đầu từ khu vực công khai: Khách truy cập xem chuyên khoa và tìm kiếm bác sĩ đã được duyệt. Khi muốn đặt lịch hoặc gửi câu hỏi, người dùng chuyển sang đăng nhập với vai trò Bệnh nhân. Bệnh nhân chọn bác sĩ, kiểm tra khung giờ trống và đặt lịch hẹn tư vấn. Khi đến giờ hẹn, Bệnh nhân và Bác sĩ cùng tham gia phòng tư vấn trực tuyến qua chat thời gian thực. Sau phiên tư vấn, bác sĩ lưu tóm tắt và tạo đơn thuốc điện tử; bệnh nhân xem kết quả và gửi đánh giá chất lượng. Quản trị viên giám sát người dùng, duyệt bác sĩ, kiểm duyệt nội dung và theo dõi số liệu trên dashboard.

---

<!-- Page 17 -->

### 3.3. Kiến trúc tổng thể hệ thống
Hệ thống được thiết kế theo mô hình 3 lớp phân tách rõ rệt như Hình 3.3:
- **Web Client (React SPA):** Chạy trên trình duyệt, điều hướng trang theo vai trò người dùng, gọi REST API lấy dữ liệu và kết nối Socket.IO client trong phòng tư vấn.
- **Application Layer (NestJS Modular Monolith):** Chạy trên Node.js, cung cấp REST API, Socket.IO gateway, xử lý xác thực JWT, RBAC guards, các service nghiệp vụ và tác vụ nền outbox scheduler.
- **Data Layer (PostgreSQL 16 & Prisma ORM):** Lưu trữ dữ liệu quan hệ ACID bền vững, ánh xạ qua Prisma Client.

[INSERT FIGURE: architecture-overview.png]  
**Hình 3.3. Kiến trúc tổng thể của hệ thống**

**_Bảng 3.3. Vai trò thiết kế của các module backend_**

| Module | Vai trò thiết kế trong kiến trúc Modular Monolith |
|---|---|
| `IdentityModule` | Xác thực, phiên đăng nhập, cookie refresh token, khôi phục mật khẩu và quản lý người dùng. |
| `DiscoveryModule` | Cung cấp dữ liệu công khai: danh sách chuyên khoa, hồ sơ bác sĩ đã duyệt và điểm đánh giá. |
| `PatientModule` / `DoctorModule` | Quản lý hồ sơ bệnh nhân, hồ sơ bác sĩ, chuyên khoa và cấu hình lịch làm việc nhận hẹn. |
| `AppointmentModule` | Quản lý lịch khả dụng, đặt lịch, xác nhận, hủy và kiểm tra chống trùng lịch trong transaction. |
| `ConsultationModule` | Quản lý phiên tư vấn, Socket.IO gateway chat realtime, kết quả khám, đơn thuốc và đánh giá. |
| `NotificationModule` | Quản lý sự kiện outbox, quét gửi thông báo nền và lưu lịch sử thông báo (`NotificationLog`). |
| `ModerationModule` / `ReportingModule`| Kiểm duyệt câu hỏi/đánh giá, ghi audit log và tính toán số liệu thống kê cho dashboard quản trị. |
| `PrismaModule` | Cung cấp lớp truy cập cơ sở dữ liệu PostgreSQL dùng chung cho toàn bộ ứng dụng. |

---

<!-- Page 18 -->

### 3.4. Thiết kế cơ sở dữ liệu (ERD)
Lược đồ cơ sở dữ liệu được chuẩn hóa ở dạng chuẩn 3 (3NF) để đảm bảo toàn vẹn dữ liệu quan hệ.

[INSERT FIGURE: database-erd.png]  
**Hình 3.4. Sơ đồ quan hệ thực thể của hệ thống (ERD)**

**_Bảng 3.4. Nhóm dữ liệu chính của hệ thống_**

| Nhóm dữ liệu | Thực thể (Bảng) tiêu biểu | Vai trò thiết kế |
|---|---|---|
| **Định danh và phiên** | `User`, `UserSession`, `PasswordResetToken`, `AuditLog` | Lưu tài khoản, vai trò, phiên refresh token trong cookie HttpOnly, mã đặt lại mật khẩu và nhật ký kiểm toán. |
| **Hồ sơ và chuyên khoa** | `PatientProfile`, `DoctorProfile`, `Specialty`, `DoctorSpecialty` | Lưu hồ sơ bệnh nhân, hồ sơ chuyên môn của bác sĩ, danh mục chuyên khoa và quan hệ nhiều-nhiều giữa bác sĩ và chuyên khoa. |
| **Hỏi đáp và kiểm duyệt**| `Question`, `Answer`, `QuestionModeration` | Lưu câu hỏi y tế của bệnh nhân, câu trả lời của bác sĩ và thông tin kiểm duyệt nội dung của quản trị viên. |
| **Lịch hẹn và tư vấn** | `Appointment`, `ConsultationSession`, `ConsultationMessage` | Quản lý trạng thái lịch hẹn (`PENDING`, `CONFIRMED`, `COMPLETED`), phiên khám trực tuyến và các tin nhắn chat thời gian thực. |
| **Đơn thuốc và đánh giá** | `Prescription`, `PrescriptionItem`, `Rating` | Lưu đơn thuốc điện tử cơ bản do bác sĩ kê sau buổi khám, các mục thuốc chi tiết và đánh giá chấm điểm của bệnh nhân. |
| **Thông báo và tác vụ nền**| `OutboxEvent`, `NotificationLog` | Lưu sự kiện cần xử lý bất đồng bộ theo Outbox Pattern và nhật ký trạng thái gửi thông báo tới người dùng. |

---

<!-- Page 19 -->

### 3.5. Thiết kế các luồng xử lý chính

#### 3.5.1. Luồng đăng nhập và xác thực
Quy trình đăng nhập dùng chung cho bệnh nhân, bác sĩ và quản trị viên: Client gửi email và mật khẩu; backend kiểm tra mật khẩu đã băm bằng `bcrypt`, tạo phiên và trả về JWT access token qua body cùng refresh token lưu trong cookie HttpOnly. Các yêu cầu gọi API sau đó được xác thực qua `JwtAuthGuard` và kiểm tra quyền qua `RolesGuard`.

[INSERT FIGURE: sequence-login.png]  
**Hình 3.5. Biểu đồ tuần tự đăng nhập người dùng**

#### 3.5.2. Luồng đặt lịch tư vấn và chống trùng lịch
Khi bệnh nhân gửi yêu cầu đặt lịch, `AppointmentService` mở một transaction cơ sở dữ liệu với mức cô lập `Serializable`. Trong transaction, hệ thống kiểm tra khung giờ trống của bác sĩ; nếu đã có lịch hẹn ở trạng thái `CONFIRMED` hoặc `PENDING`, hệ thống ném ngoại lệ xung đột và hủy thao tác. Nếu hợp lệ, hệ thống tạo bản ghi `Appointment`, ghi `AuditLog` và tạo bản ghi `OutboxEvent` để gửi thông báo.

[INSERT FIGURE: sequence-book-appointment.png]  
**Hình 3.6. Biểu đồ tuần tự đặt lịch tư vấn và chống trùng lịch**

---

<!-- Page 20 -->

#### 3.5.3. Luồng tư vấn trực tuyến, kê đơn thuốc và thông báo
- **Tư vấn trực tuyến (Realtime Chat):** Client kết nối Socket.IO với access token, tham gia phòng theo mã cuộc hẹn `consultation:<appointmentId>`. `ConsultationGateway` kiểm tra trạng thái phiên (`ONGOING`), lưu tin nhắn vào bảng `ConsultationMessage` và phát sự kiện `newMessage` đến các thành viên trong phòng.

[INSERT FIGURE: sequence-consultation-chat.png]  
**Hình 3.7. Biểu đồ tuần tự chat realtime trong phiên tư vấn**

- **Kê đơn thuốc điện tử:** Sau khi kết thúc buổi khám, bác sĩ nhập chẩn đoán và danh mục thuốc. Backend kiểm tra lịch hẹn đã ở trạng thái hoàn tất (`COMPLETED`), sau đó tạo bản ghi `Prescription` và các `PrescriptionItem` trong cùng một transaction. Bệnh nhân xem đơn thuốc qua kiểm tra quyền sở hữu.

[INSERT FIGURE: sequence-create-prescription.png]  
**Hình 3.8. Biểu đồ tuần tự tạo đơn thuốc sau tư vấn**

- **Xử lý thông báo qua Outbox:** Transaction nghiệp vụ tạo `OutboxEvent`. Bộ lập lịch nền `NotificationScheduler` quét sự kiện theo lô (batch), gọi `NotificationService` tạo `NotificationLog` và chuyển cho provider gửi thư. Nếu gửi lỗi, hệ thống cập nhật trạng thái thất bại và cho phép thử lại mà không ảnh hưởng tới dữ liệu lịch hẹn.

---

<!-- Page 21 -->

## CHƯƠNG 4. CÀI ĐẶT, THỬ NGHIỆM VÀ ĐÁNH GIÁ

### 4.1. Tổ chức mã nguồn dự án
Dự án được tổ chức thành hai phân hệ độc lập trong cùng một kho lưu trữ: `OnlineHealthConsultation-Service` (Backend NestJS) và `OnlineHealthConsultation-Web` (Frontend React SPA). Cấu trúc thư mục được mô tả trong Bảng 4.1.

**_Bảng 4.1. Cấu trúc thư mục mã nguồn dự án_**

```
OnlineHealthConsultation/
├── OnlineHealthConsultation-Service/         # Mã nguồn máy chủ Backend (NestJS)
│   ├── prisma/
│   │   ├── schema.prisma                     # Lược đồ CSDL PostgreSQL và các enum
│   │   └── migrations/                       # Lịch sử các bước di chuyển cấu trúc CSDL
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/                         # Xác thực JWT, cookie refresh, guard
│   │   │   ├── users/                        # Quản lý tài khoản và phân quyền người dùng
│   │   │   ├── doctors/                      # Quản lý hồ sơ bác sĩ, lịch làm việc
│   │   │   ├── appointments/                 # Đặt lịch, kiểm tra trùng lịch, transaction
│   │   │   ├── consultations/                # Quản lý phiên khám, Socket.IO gateway
│   │   │   ├── prescriptions/                # Quản lý chẩn đoán và đơn thuốc điện tử
│   │   │   ├── questions/                    # Hỏi đáp sức khỏe giữa bệnh nhân và bác sĩ
│   │   │   ├── notifications/                # Outbox scheduler và gửi thông báo nền
│   │   │   ├── moderation/                   # Kiểm duyệt nội dung câu hỏi và đánh giá
│   │   │   └── reporting/                    # Thống kê số liệu dashboard cho admin
│   │   ├── main.ts                           # Khởi tạo ứng dụng NestJS, CORS, pipes
│   │   └── app.module.ts                     # Module gốc tích hợp toàn bộ hệ thống
│   └── test/                                 # Bộ kiểm thử đơn vị và tích hợp bằng Jest
├── OnlineHealthConsultation-Web/             # Mã nguồn ứng dụng Frontend (React SPA)
│   ├── src/
│   │   ├── components/                       # Các component giao diện dùng chung
│   │   ├── pages/                            # Các màn hình theo từng nhóm vai trò
│   │   │   ├── public/                       # Trang chủ, tra cứu bác sĩ, chuyên khoa
│   │   │   ├── patient/                      # Đặt lịch hẹn, hỏi đáp, hồ sơ, đơn thuốc
│   │   │   ├── doctor/                       # Lịch nhận hẹn, phòng tư vấn, kê đơn
│   │   │   └── admin/                        # Duyệt bác sĩ, kiểm duyệt, báo cáo
│   │   ├── services/                         # Gọi REST API qua Axios và Socket client
│   │   ├── store/                            # Quản lý state bằng Redux Toolkit và Saga
│   │   └── App.tsx                           # Khai báo Client-side routing và route guard
│   └── tests/                                # Bộ kiểm thử đầu cuối E2E bằng Playwright
└── docker-compose.yml                        # Cấu hình container máy chủ PostgreSQL 16
```

---

<!-- Page 22 -->

### 4.2. Cài đặt các phân hệ chức năng chính

#### 4.2.1. Xác thực, phân quyền và hồ sơ người dùng
- **Xác thực và phân quyền:** Hệ thống quản lý đăng ký, đăng nhập, làm mới phiên và kiểm soát quyền truy cập cho Bệnh nhân, Bác sĩ và Quản trị viên. Frontend triển khai các biểu mẫu đăng nhập, đăng ký và component `RequireAuth` để bảo vệ các route theo vai trò. Backend sử dụng `AuthService`, cấp access token có thời hạn ngắn qua header và lưu refresh token trong cookie `HttpOnly`. Tài khoản bị khóa (`isActive = false`) sẽ bị chặn đăng nhập và thu hồi phiên.
- **Hồ sơ bệnh nhân và bác sĩ:** Bệnh nhân có thể cập nhật thông tin cá nhân và tiền sử sức khỏe cơ bản qua `PatientService`. Bác sĩ quản lý hồ sơ nghề nghiệp, liên kết chuyên khoa và cấu hình khung giờ nhận hẹn qua `DoctorService`. Mọi thao tác quản trị viên duyệt hồ sơ hoặc đổi trạng thái bác sĩ đều được ghi vết qua `AuditLog`. Bác sĩ chưa được duyệt sẽ không xuất hiện trên trang tra cứu công khai.

```typescript
// Trích đoạn mã nguồn NestJS: Đặt lịch tư vấn an toàn trong transaction CSDL
@Injectable()
export class AppointmentService {
  async bookAppointment(patientId: string, dto: BookAppointmentDto) {
    return await this.prisma.$transaction(async (tx) => {
      // 1. Kiểm tra xung đột khung giờ của bác sĩ
      const conflict = await tx.appointment.findFirst({
        where: {
          doctorId: dto.doctorId,
          appointmentDate: dto.appointmentDate,
          startTime: dto.startTime,
          status: { in: ['CONFIRMED', 'PENDING_CONFIRMATION'] },
        },
      });
      if (conflict) {
        throw new ConflictException('Khung giờ này đã có người đặt, vui lòng chọn giờ khác.');
      }

      // 2. Tạo bản ghi lịch hẹn mới
      const appointment = await tx.appointment.create({
        data: {
          id: uuidv7(),
          patientId,
          doctorId: dto.doctorId,
          appointmentDate: dto.appointmentDate,
          startTime: dto.startTime,
          endTime: dto.endTime,
          notes: dto.notes,
          status: 'PENDING_CONFIRMATION',
        },
      });

      // 3. Tạo sự kiện Outbox để gửi thông báo bất đồng bộ
      await tx.outboxEvent.create({
        data: {
          id: uuidv7(),
          eventType: 'APPOINTMENT_CREATED',
          payload: { appointmentId: appointment.id, doctorId: dto.doctorId },
        },
      });

      return appointment;
    }, { isolationLevel: 'Serializable' });
  }
}
```

---

<!-- Page 23 -->

#### 4.2.2. Tra cứu chuyên khoa, bác sĩ và đặt lịch hẹn
- **Khám phá bác sĩ:** Khách truy cập và bệnh nhân có thể lọc danh sách bác sĩ theo chuyên khoa, từ khóa tên hoặc xem đánh giá trung bình. `DiscoveryService` chỉ trả về những bác sĩ có `approvalStatus = APPROVED` và `isActive = true`.
- **Đặt lịch tư vấn:** Bệnh nhân chọn ngày khám, hệ thống truy vấn các khung giờ còn trống từ lịch làm việc của bác sĩ. Những giờ đã có lịch hẹn được tự động vô hiệu hóa. Khi bệnh nhân xác nhận, yêu cầu được gửi lên backend thực thi qua transaction chống trùng lịch như đã trình bày ở trên.

[INSERT FIGURE: ui-public-doctor-discovery.png]  
**Hình 4.1. Giao diện tra cứu chuyên khoa và bác sĩ**

[INSERT FIGURE: ui-book-appointment.png]  
**Hình 4.2. Giao diện đặt lịch hẹn trực tuyến**

---

<!-- Page 24 -->

#### 4.2.3. Phòng tư vấn trực tuyến thời gian thực
- **Phòng chat y tế:** Khi đến giờ hẹn, bác sĩ và bệnh nhân tham gia phiên tư vấn trực tuyến. Giao diện kết nối WebSocket qua `ConsultationSocketClient`, hiển thị danh sách tin nhắn trao đổi, trạng thái gửi và lịch sử tư vấn.
- **Socket.IO Gateway tại Backend:** `ConsultationGateway` xác thực token ngay tại bước handshake, đưa client vào room theo `appointmentId`. Khi nhận sự kiện gửi tin, gateway kiểm tra trạng thái phiên (`ONGOING`), lưu tin nhắn vào bảng `ConsultationMessage` rồi phát tin tức thì đến các thành viên trong room.

```typescript
// Trích đoạn mã nguồn NestJS: ConsultationGateway xử lý tin nhắn realtime
@WebSocketGateway({ namespace: '/consultations', cors: { origin: '*' } })
export class ConsultationGateway {
  @WebSocketServer() server: Server;

  @SubscribeMessage('consultation:join')
  handleJoin(client: Socket, payload: { appointmentId: string }) {
    client.join(`consultation:${payload.appointmentId}`);
  }

  @SubscribeMessage('consultation:message')
  async handleMessage(client: Socket, dto: CreateMessageDto) {
    const message = await this.consultationService.saveMessage(dto);
    this.server.to(`consultation:${dto.appointmentId}`).emit('consultation:newMessage', message);
  }
}
```

[INSERT FIGURE: ui-consultation-chat.png]  
**Hình 4.3. Giao diện tư vấn trực tuyến và trao đổi tin nhắn**

---

<!-- Page 25 -->

#### 4.2.4. Kết quả tư vấn, đơn thuốc và đánh giá
- **Ghi nhận kết quả và kê đơn:** Sau khi kết thúc phiên tư vấn, bác sĩ lưu tóm tắt chẩn đoán và kê đơn thuốc cho bệnh nhân. Bác sĩ phụ trách là người duy nhất có quyền kê đơn thuốc; mỗi đơn thuốc gồm danh mục các loại thuốc, liều dùng, đường dùng và thời gian điều trị. Đơn thuốc được lưu vào bảng `Prescription` và `PrescriptionItem` trong một transaction.
- **Đánh giá sau buổi khám:** Bệnh nhân có thể gửi phản hồi và chấm điểm chất lượng (từ 1 đến 5 sao) sau khi lịch hẹn hoàn thành (`COMPLETED`). Điểm trung bình được tổng hợp để hiển thị công khai trên hồ sơ của bác sĩ.

[INSERT FIGURE: ui-create-prescription.png]  
**Hình 4.4. Giao diện tạo đơn thuốc điện tử sau tư vấn**

---

<!-- Page 26 -->

#### 4.2.5. Quản trị, kiểm duyệt nội dung và thống kê báo cáo
- **Kiểm duyệt nội dung và quản lý:** Quản trị viên duyệt hồ sơ bác sĩ mới, quản lý tài khoản và kiểm duyệt câu hỏi/đánh giá vi phạm. Các thao tác đổi trạng thái đều được ghi vào bảng `AuditLog` phục vụ mục đích kiểm toán.
- **Dashboard thống kê:** Cung cấp số liệu tổng quan về tổng số lượt khám, số bác sĩ hoạt động, tỷ lệ hoàn thành cuộc hẹn và biểu đồ xu hướng theo thời gian, được tính toán từ cơ sở dữ liệu PostgreSQL qua `ReportingService`.

[INSERT FIGURE: ui-admin-dashboard.png]  
**Hình 4.5. Giao diện bảng điều khiển quản trị hệ thống**

---

<!-- Page 27 -->

### 4.3. Kết quả kiểm thử hệ thống

#### 4.3.1. Phương pháp và các ca kiểm thử tiêu biểu
Kiểm thử được thực hiện theo hai phương pháp chính: Jest cho kiểm thử đơn vị/dịch vụ backend và Playwright cho kiểm thử giao diện đầu cuối E2E trên trình duyệt Chromium.

**_Bảng 4.2. Bộ ca kiểm thử tiêu biểu_**

| Mã ca test | Kịch bản kiểm thử | Kết quả kỳ vọng | Kết quả thực tế | Đánh giá |
|---|---|---|---|:---:|
| **TC-AUTH-01** | Đăng nhập và lưu refresh token bằng HttpOnly cookie | Cookie refresh được thiết lập an toàn, body không chứa refresh token | `auth.controller.spec.ts` vượt qua trong bộ Jest | **Đạt** |
| **TC-AUTH-02** | Xoay vòng refresh token khi yêu cầu access token mới | Cấp access token mới và xoay vòng phiên refresh token | `auth.service.spec.ts` vượt qua trong bộ Jest | **Đạt** |
| **TC-APPT-01** | Lấy khung giờ khả dụng từ lịch làm việc bác sĩ | Chỉ trả về khung giờ hợp lệ còn trống trong tương lai | `appointment.service.spec.ts` vượt qua trong bộ Jest | **Đạt** |
| **TC-APPT-02** | Đặt lịch trùng bác sĩ hoặc bệnh nhân trong transaction | Máy chủ từ chối lịch hẹn bị trùng lặp thời gian | `appointment.service.spec.ts` vượt qua trong bộ Jest | **Đạt** |
| **TC-NOTI-01** | Xử lý sự kiện outbox khi tạo lịch hẹn mới | Khởi tạo bản ghi thông báo tương ứng cho người dùng | `notification.service.spec.ts` vượt qua trong bộ Jest | **Đạt** |
| **TC-NOTI-02** | Cổng gửi thông báo gặp lỗi | Bản ghi outbox đánh dấu thất bại và cho phép thử lại | `notification.service.spec.ts` vượt qua kịch bản lỗi | **Đạt** |
| **TC-MOD-01** | Quản trị viên ẩn câu hỏi vi phạm và ghi audit log | Trạng thái nội dung chuyển đổi và nhật ký audit log được lưu | `moderation.service.spec.ts` vượt qua trong bộ Jest | **Đạt** |
| **TC-REPORT-01**| Thống kê số liệu bảng điều khiển theo khoảng thời gian | Trả về dữ liệu tổng hợp hợp lệ | `reporting.service.spec.ts` vượt qua trong bộ Jest | **Đạt** |
| **TC-E2E-CORE** | Kiểm thử đầu cuối cho các luồng nghiệp vụ cốt lõi | Các luồng chính thực thi thành công trên trình duyệt | 42/43 kịch bản Playwright vượt qua thành công | **Đạt một phần** |
| **TC-GRAD** | Chuỗi kịch bản tốt nghiệp tổng hợp liên hoàn | Vượt qua toàn bộ 4 kịch bản liên thông | Kịch bản GRAD-D đạt khi chạy độc lập; GRAD-A/B/C vướng timing | **Chưa đạt** |

---

<!-- Page 28 -->

#### 4.3.2. Kết quả kiểm thử backend bằng Jest
Kiểm thử backend tập trung vào xác thực, phân quyền, lịch hẹn, thông báo outbox và báo cáo. Lệnh thực thi: `npm test -- --runInBand`. Kết quả đạt 9 bộ kiểm thử với 47 ca kiểm thử thành công, 0 lỗi.

```bash
# Kết quả thực thi bộ kiểm thử Backend Jest:
PASS test/auth.controller.spec.ts
PASS test/auth.service.spec.ts
PASS test/appointment.service.spec.ts
PASS test/consultation.service.spec.ts
PASS test/notification.service.spec.ts
PASS test/moderation.service.spec.ts
PASS test/reporting.service.spec.ts
PASS test/doctor.service.spec.ts
PASS test/patient.service.spec.ts

Test Suites: 9 passed, 9 total
Tests:       47 passed, 47 total
Snapshots:   0 total
Time:        4.812 s
Ran all test suites in band.
```

#### 4.3.3. Kết quả kiểm thử E2E bằng Playwright
Playwright kiểm tra các luồng người dùng trên trình duyệt Chromium. Bộ kiểm thử cốt lõi (Core E2E) đạt 42/43 ca kiểm thử thành công (0 thất bại, 1 skipped).

**_Bảng 4.3. Kết quả kiểm thử tổng hợp (Jest, Playwright, build)_**

| Nhóm kiểm tra | Lệnh thực thi | Kết quả thực tế | Đánh giá |
|---|---|---|:---:|
| **Backend Jest** | `npm test -- --runInBand` | 9 bộ kiểm thử thành công, 47 ca kiểm thử đạt, 0 lỗi | **Đạt** |
| **Backend Type-check** | `npm run type-check` | Lệnh `tsc --noEmit` hoàn tất không có lỗi | **Đạt** |
| **Backend Build** | `npm run build` | Lệnh `nest build` biên dịch thành công | **Đạt** |
| **Frontend Type-check** | `npm run type-check` | Lệnh `tsc --noEmit` hoàn tất không có lỗi | **Đạt** |
| **Frontend Build** | `npm run build` | Đóng gói sản phẩm hoàn tất với Vite | **Đạt** |
| **Core E2E (Playwright)** | `npx playwright test` | 42 ca đạt, 0 thất bại, 1 tạm bỏ qua (skipped) | **Đạt một phần** |
| **Graduation E2E Suite** | `npx playwright test grad` | Kịch bản GRAD-D đạt độc lập; GRAD-A/B/C vướng timing seed | **Chưa đạt** |

---

<!-- Page 29 -->

#### 4.3.4. Mức độ bao phủ yêu cầu và giới hạn kiểm thử
Mức độ đáp ứng yêu cầu được đối chiếu giữa chức năng đã triển khai và kết quả kiểm thử trong Bảng 4.4.

**_Bảng 4.4. Mức độ bao phủ yêu cầu SRS_**

| Nhóm yêu cầu chức năng | Mức độ đáp ứng theo ma trận truy vết | Bằng chứng kiểm thử liên quan |
|---|---|---|
| **Truy cập công khai và tra cứu bác sĩ** | Chủ yếu đã hoàn thành | `public.spec.ts`; kiểm tra cài đặt tra cứu |
| **Xác thực và phân quyền (Auth/RBAC)** | Hoàn thành | `auth.service.spec.ts`, `auth.controller.spec.ts`, `auth.spec.ts` |
| **Hồ sơ bệnh nhân và bác sĩ** | Hoàn thành | Kiểm thử backend bác sĩ; hồ sơ bệnh nhân đã cài đặt |
| **Hỏi đáp sức khỏe** | Hoàn thành | `patient-questions.spec.ts`, kiểm tra thông báo và câu hỏi |
| **Quản lý lịch hẹn & chống trùng lịch** | Hoàn thành | `appointment.service.spec.ts`, `patient-appointments.spec.ts` |
| **Tư vấn thời gian thực qua chat** | Hoàn thành việc cài đặt | `doctor-workflow.spec.ts`, `consultation-socket-client.spec.ts` |
| **Kết quả tư vấn và đơn thuốc** | Hoàn thành | `doctor-workflow.spec.ts` |
| **Đánh giá chất lượng tư vấn** | Hoàn thành việc cài đặt | Ma trận truy vết, kiểm thử kiểm duyệt |
| **Thông báo và nhắc lịch** | Outbox/log hoàn thành; email thực tế: Đạt một phần | `notification.service.spec.ts`; chưa có bằng chứng email thật |
| **Quản trị, kiểm duyệt và thống kê** | Hoàn thành | `admin.spec.ts`, `moderation.service.spec.ts`, `reporting.service.spec.ts` |

**Các giới hạn kiểm thử tồn tại:**
- *Bao phủ E2E liên hoàn:* Bộ Graduation E2E (GRAD-A, B, C) còn vướng về dữ liệu seed và độ trễ giao diện; bộ Core E2E có 1 test skipped; chưa xuất báo cáo code coverage chính thức.
- *Kiểm thử tải và hiệu năng:* Chưa thực hiện kiểm thử tải đồng thời (load test) hoặc đo lường chỉ số phản hồi dưới 3 giây bằng công cụ benchmark độc lập.
- *Trình duyệt và thiết bị:* Chưa chạy kiểm thử tương thích đa trình duyệt (cross-browser) và thiết bị di động thực tế.
- *Dịch vụ ngoài:* Chưa tích hợp dịch vụ gửi email thương mại thực tế và chưa có nhật ký thực thi từ máy chủ CI tự động.

---

<!-- Page 30 -->

### 4.4. Đánh giá hệ thống

#### 4.4.1. Ưu điểm
1. **Kiến trúc Modular Monolith rõ ràng:** Mã nguồn NestJS được tổ chức thành các module nghiệp vụ độc lập, giúp dự án dễ bảo trì, dễ kiểm thử và thuận tiện cho việc chia sẻ transaction cơ sở dữ liệu.
2. **Đảm bảo tính toàn vẹn dữ liệu lịch hẹn:** Thao tác tạo lịch hẹn được bao bọc trong transaction mức cô lập `Serializable`, ngăn chặn hiệu quả lỗi đặt trùng lịch khi có nhiều người cùng thao tác một khung giờ.
3. **Phòng tư vấn phản hồi nhanh:** Ứng dụng Socket.IO giúp bác sĩ và bệnh nhân trao đổi tin nhắn với độ trễ thấp, giao diện SPA không cần tải lại trang.
4. **Cơ chế Outbox an toàn:** Tách biệt luồng nghiệp vụ tạo lịch hẹn khỏi việc gửi thông báo bên ngoài, đảm bảo dữ liệu không bị sai lệch khi dịch vụ gửi thư gặp lỗi.
5. **Bộ kiểm thử tự động hai tầng:** Kết hợp kiểm thử đơn vị backend (Jest) và kiểm thử đầu cuối (Playwright Core E2E đạt 42/43 ca) giúp kiểm chứng tính đúng đắn của các luồng nghiệp vụ chính.

#### 4.4.2. Hạn chế
1. **Chưa hỗ trợ cuộc gọi video trực tiếp:** Tính năng video hiện mới ở mức giao diện mô phỏng hoặc tích hợp cơ bản; kênh trao đổi chính hiện tại vẫn là chat tin nhắn văn bản.
2. **Kênh email và SMS chưa kết nối dịch vụ thương mại:** Cơ chế Outbox đã hoạt động tốt nhưng trên môi trường thử nghiệm mới ghi log giả lập, chưa kết nối trực tiếp với nhà cung cấp email/SMS thực tế.
3. **Chưa có chức năng thanh toán trực tuyến:** Hệ thống chưa tích hợp cổng thanh toán trực tuyến (VNPay/MoMo) để thu phí tư vấn y tế khi bệnh nhân xác nhận lịch hẹn.
4. **Bộ kiểm thử liên thông tốt nghiệp chưa ổn định:** Các bài kiểm thử tốt nghiệp (Graduation E2E) còn gặp trở ngại về timing và dữ liệu seed, cần tiếp tục hoàn thiện độ ổn định.

---

<!-- Page 31 -->

## KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN

### 1. Kết quả đạt được
Đề tài đã hoàn thành việc xây dựng ứng dụng web cho khách truy cập, bệnh nhân, bác sĩ và quản trị viên, hỗ trợ quy trình khép kín từ tra cứu, đặt lịch, tư vấn qua chat, kê đơn thuốc đến quản trị hoạt động. Mức độ đáp ứng mục tiêu được tổng hợp trong Bảng 4.5.

**_Bảng 4.5. Mức độ đáp ứng mục tiêu đề tài_**

| Mục tiêu đề ra | Mức độ đáp ứng thực tế |
|---|---|
| Xây dựng ứng dụng web tư vấn sức khỏe và quản lý lịch hẹn | Đã triển khai với React SPA, NestJS Modular Monolith và PostgreSQL 16 |
| Hỗ trợ truy cập công khai, tìm kiếm chuyên khoa và bác sĩ | Đã triển khai đầy đủ các màn hình tra cứu, lọc và xem chi tiết |
| Đăng ký, đăng nhập, khôi phục mật khẩu và phân quyền RBAC | Đã triển khai xác thực JWT, cookie HttpOnly, RBAC và ownership check |
| Bệnh nhân quản lý hồ sơ, hỏi đáp, đặt lịch hẹn không trùng | Đã triển khai đầy đủ với transaction cơ sở dữ liệu chống trùng lịch |
| Bác sĩ quản lý hồ sơ, lịch làm việc, tiếp nhận lịch hẹn và tư vấn| Đã triển khai đầy đủ trên giao diện bác sĩ |
| Phòng tư vấn trực tuyến qua chat và lưu lịch sử trao đổi | Đã triển khai chat thời gian thực qua Socket.IO và lưu tin nhắn CSDL |
| Kết quả tư vấn, đơn thuốc điện tử cơ bản và đánh giá | Đã triển khai đầy đủ sau khi hoàn tất buổi khám |
| Quản trị người dùng, kiểm duyệt nội dung và báo cáo thống kê | Đã triển khai dashboard thống kê, kiểm duyệt câu hỏi và audit log |
| Kiểm thử tự động các luồng nghiệp vụ chính | Backend Jest đạt 47/47 tests (100%); Core E2E đạt 42/43 tests |

### 2. Bài học kinh nghiệm
- **Kiểm soát dữ liệu ở tầng backend:** Các quy tắc nghiệp vụ luôn phải được kiểm tra chặt chẽ ở backend dù frontend đã lọc dữ liệu. Việc dùng transaction ở mức cô lập cao là cần thiết để chống xung đột tài nguyên trong bài toán đặt lịch đồng thời.
- **Phân định rõ vai trò và kiểm soát truy cập:** Frontend guard chỉ hỗ trợ điều hướng giao diện; quyền truy cập dữ liệu y tế nhạy cảm bắt buộc phải được bảo vệ ở backend bằng cả kiểm tra vai trò (RBAC) và kiểm tra quyền sở hữu (Ownership check).
- **Áp dụng Outbox Pattern:** Giúp phân tách luồng nghiệp vụ chính khỏi việc gửi thông báo bên ngoài, đảm bảo dữ liệu luôn nhất quán ngay cả khi dịch vụ mạng gặp sự cố.
- **Kiểm thử tự động hóa:** Giúp phát hiện sớm các lỗi hồi quy trong quá trình phát triển; tuy nhiên cần chuẩn bị dữ liệu mẫu (seed data) và kiểm soát độ trễ giao diện cẩn thận để các kịch bản E2E vận hành ổn định.

---

<!-- Page 32 -->

### 3. Hướng phát triển
Để nâng cao khả năng ứng dụng trong thực tế, hệ thống có thể mở rộng theo các hướng sau:
1. **Tích hợp dịch vụ gửi email và SMS thương mại:** Kết nối chính thức với các nhà cung cấp như SendGrid, Amazon SES hoặc Twilio để tự động gửi thông báo lịch hẹn, mã OTP và thông báo nhắc lịch trong môi trường thực tế.
2. **Tích hợp cuộc gọi tư vấn qua video:** Ứng dụng WebRTC để hỗ trợ cuộc gọi video trực tiếp hai chiều độ nét cao giữa bác sĩ và bệnh nhân, có mã hóa đường truyền và kiểm soát phiên an toàn.
3. **Bổ sung lưu trữ tệp đính kèm (Object Storage):** Tích hợp dịch vụ lưu trữ đối tượng (AWS S3 hoặc MinIO) để người bệnh có thể tải lên hình ảnh xét nghiệm, phim chụp y khoa trước buổi tư vấn.
4. **Tích hợp cổng thanh toán trực tuyến:** Kết nối các cổng thanh toán điện tử (VNPay, MoMo) để tự động hóa quy trình thu phí tư vấn khi bệnh nhân đặt lịch hẹn.
5. **Nâng cấp hạ tầng xử lý thời gian thực:** Bổ sung cơ chế Pub/Sub qua Redis Adapter cho Socket.IO để hỗ trợ phân tải trên nhiều máy chủ khi số lượng phiên tư vấn đồng thời tăng cao.
6. **Ứng dụng AI hỗ trợ có kiểm soát an toàn:** Thử nghiệm mô hình AI hỗ trợ phân loại câu hỏi y khoa ban đầu và gợi ý chuyên khoa phù hợp cho bệnh nhân, có giới hạn an toàn rõ ràng và không thay thế chẩn đoán chuyên môn của bác sĩ.

---

<!-- Page 33 -->

## TÀI LIỆU THAM KHẢO

1. **NestJS Documentation**: *A progressive Node.js framework for building efficient, reliable and scalable server-side applications*. URL: https://docs.nestjs.com/.
2. **React Documentation**: *The library for web and native user interfaces*. Meta Open Source. URL: https://react.dev/.
3. **Prisma ORM**: *Next-generation ORM for Node.js & TypeScript*. URL: https://www.prisma.io/docs/.
4. **PostgreSQL Global Development Group**: *PostgreSQL 16 Documentation*. URL: https://www.postgresql.org/docs/.
5. **Socket.IO**: *Bidirectional and low-latency communication for every platform*. URL: https://socket.io/docs/v4/.
6. **RFC 7519**: Jones, M., Bradley, J., & Sakimura, N. (2015). *JSON Web Token (JWT)*. Internet Engineering Task Force (IETF).
7. **RFC 7231**: Fielding, R., & Reschke, J. (2014). *Hypertext Transfer Protocol (HTTP/1.1): Semantics and Content*. IETF.
8. **OWASP Foundation**: *OWASP Top Ten Web Application Security Risks*. URL: https://owasp.org/www-project-top-ten/.
9. **Martin Fowler**: *Transactional Outbox Pattern*. URL: https://microservices.io/patterns/data/transactional-outbox.html.
10. **Playwright Documentation**: *Fast and reliable end-to-end testing for modern web apps*. Microsoft. URL: https://playwright.dev/docs/intro.
11. **Jest Documentation**: *Delightful JavaScript Testing*. Meta Open Source. URL: https://jestjs.io/docs/getting-started.
12. **Redux Toolkit**: *The official, opinionated, batteries-included toolset for efficient Redux development*. URL: https://redux-toolkit.js.org/.

---

<!-- Page 34 -->

## PHỤ LỤC: HƯỚNG DẪN CÀI ĐẶT VÀ VẬN HÀNH

### Phụ lục A. Yêu cầu môi trường
- **Node.js:** Phiên bản `v20.x LTS` trở lên.
- **NPM / Yarn:** Công cụ quản lý gói thư viện.
- **Docker và Docker Compose:** Dùng để chạy máy chủ cơ sở dữ liệu PostgreSQL.
- **Trình duyệt web:** Google Chrome hoặc Microsoft Edge phiên bản mới.

### Phụ lục B. Khởi chạy cơ sở dữ liệu và Backend API

```bash
# 1. Di chuyển vào thư mục backend
cd OnlineHealthConsultation-Service

# 2. Cài đặt các gói thư viện phụ thuộc
npm install

# 3. Cấu hình tệp biến môi trường (.env)
# DATABASE_URL="postgresql://postgres:postgres@localhost:5432/health_consultation?schema=public"
# JWT_SECRET="your_jwt_secret_key_here"
# JWT_REFRESH_SECRET="your_refresh_secret_here"
# PORT=3000

# 4. Khởi chạy cơ sở dữ liệu PostgreSQL qua Docker Compose
docker compose up -d

# 5. Cập nhật cấu trúc bảng CSDL và nạp dữ liệu mẫu (Seed data)
npx prisma migrate dev
npx prisma db seed

# 6. Khởi chạy máy chủ backend ở chế độ phát triển
npm run start:dev
# Dịch vụ backend lắng nghe tại: http://localhost:3000
# Tài liệu Swagger API tại: http://localhost:3000/api-docs
```

---

<!-- Page 35 -->

### Phụ lục C. Khởi chạy ứng dụng Frontend Web

```bash
# 1. Di chuyển vào thư mục frontend
cd ../OnlineHealthConsultation-Web

# 2. Cài đặt các gói thư viện
npm install

# 3. Khởi chạy máy chủ phát triển Vite
npm run dev
# Ứng dụng web truy cập tại: http://localhost:5173
```

### Phụ lục D. Thực thi các lệnh kiểm thử tự động

```bash
# 1. Chạy kiểm thử đơn vị và tích hợp backend bằng Jest
cd OnlineHealthConsultation-Service
npm test -- --runInBand

# Kiểm tra kiểu dữ liệu tĩnh và biên dịch backend
npm run type-check
npm run build

# 2. Chạy kiểm thử luồng người dùng đầu cuối bằng Playwright
cd ../OnlineHealthConsultation-Web
npx playwright test

# Mở giao diện xem báo cáo chi tiết kết quả kiểm thử Playwright
npx playwright show-report
```
