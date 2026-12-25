// Nội dung trang pháp lý (T23, AC-24, AC-29, AC-30). Bản nháp, cần anh/chị đọc lại trước khi ra mắt.
type Doc = { title: string; body: string[] };
export const LEGAL: Record<'about' | 'privacy' | 'disclaimer' | 'affiliate', { en: Doc; vi: Doc }> = {
  about: {
    en: { title: 'About Gym A4', body: [
      'Gym A4 is a free web app with workouts you can do anywhere: at home, at the office, in the park or at the gym.',
      'There are no accounts and no login. Settings and your workout log stay on your own device.',
      'Articles are drafted with the help of AI and reviewed by people before publishing. Translations into other languages are machine-made at first and marked as such until a native speaker reviews them.',
      '## Contact', 'Found a mistake or a bad translation? Open an issue at github.com/cva4com/gym.' ] },
    vi: { title: 'Giới thiệu Gym A4', body: [
      'Gym A4 là web app miễn phí hướng dẫn tập luyện ở mọi nơi: ở nhà, văn phòng, công viên hay phòng gym.',
      'Không có tài khoản, không cần đăng nhập. Cài đặt và nhật ký tập chỉ lưu trên máy của bạn.',
      'Bài viết được soạn với sự hỗ trợ của AI và được người duyệt trước khi đăng. Bản dịch sang ngôn ngữ khác ban đầu là dịch máy và được ghi rõ cho đến khi người bản xứ duyệt.',
      '## Liên hệ', 'Thấy nội dung sai hoặc bản dịch chưa tốt? Hãy tạo issue tại github.com/cva4com/gym.' ] },
  },
  privacy: {
    en: { title: 'Privacy policy', body: [
      'Gym A4 has no login and does not collect your name, email or other personal information.',
      '## Data on your device', 'Your theme, language, illustration choice, shop country, training plan, workout log, last calorie result and ticked shopping items are stored in your browser (localStorage / IndexedDB). Pages you open are also saved so they work offline. You can delete them at any time by clearing site data.',
      '## Camera', 'The rep counter uses your camera only after you allow it. Video frames are processed entirely on your device and are never uploaded or recorded.',
      '## Statistics', 'We use Google Analytics to count visits. Google receives your IP address, the page address and normal browser information, and sets the cookies _ga and _ga_* (kept for up to 2 years) to tell visits apart. Your workout log, training plan and camera images are never sent. You can block or delete these cookies in your browser settings; the app works the same without them.',
      '## Third parties', 'Videos are embedded from YouTube (privacy-enhanced mode) and only load when you tap play. Shop links lead to third-party stores with their own privacy policies.' ] },
    vi: { title: 'Chính sách quyền riêng tư', body: [
      'Gym A4 không có đăng nhập và không thu thập tên, email hay thông tin cá nhân của bạn.',
      '## Dữ liệu trên máy của bạn', 'Theme, ngôn ngữ, lựa chọn hình minh họa, quốc gia mua sắm, lịch tập, nhật ký tập, kết quả tính calo gần nhất và các món đi chợ đã đánh dấu được lưu trong trình duyệt (localStorage / IndexedDB). Các trang bạn mở cũng được lưu để dùng khi không có mạng. Bạn có thể xóa bất cứ lúc nào bằng cách xóa dữ liệu trang web.',
      '## Camera', 'Chức năng đếm rep chỉ dùng camera sau khi bạn cho phép. Hình ảnh được xử lý hoàn toàn trên máy, không bao giờ được tải lên hay ghi lại.',
      '## Thống kê', 'Chúng tôi dùng Google Analytics để đếm lượt truy cập. Google nhận địa chỉ IP, địa chỉ trang và thông tin trình duyệt thông thường của bạn, đồng thời đặt cookie _ga và _ga_* (lưu tối đa 2 năm) để phân biệt các lượt truy cập. Nhật ký tập, lịch tập và hình ảnh camera không bao giờ được gửi đi. Bạn có thể chặn hoặc xóa các cookie này trong cài đặt trình duyệt; app vẫn dùng được bình thường.',
      '## Bên thứ ba', 'Video được nhúng từ YouTube (chế độ bảo vệ quyền riêng tư) và chỉ tải khi bạn bấm phát. Link mua sắm dẫn tới cửa hàng bên thứ ba có chính sách riêng.' ] },
  },
  disclaimer: {
    en: { title: 'Medical disclaimer', body: [
      'The content on Gym A4 is for general information and education only. It is not medical advice and does not replace advice from a doctor or qualified professional.',
      'Talk to a health professional before starting a new exercise program, especially if you are pregnant, have a heart condition, high blood pressure, joint problems or are recovering from an injury.',
      'Stop exercising immediately if you feel pain, dizziness, chest pain or shortness of breath.',
      'The camera rep counter and calculators give estimates only.' ] },
    vi: { title: 'Miễn trừ trách nhiệm y tế', body: [
      'Nội dung trên Gym A4 chỉ nhằm cung cấp thông tin chung và giáo dục. Đây không phải lời khuyên y tế và không thay thế ý kiến của bác sĩ hay chuyên gia.',
      'Hãy hỏi ý kiến chuyên gia y tế trước khi bắt đầu chương trình tập mới, đặc biệt khi bạn đang mang thai, có bệnh tim mạch, huyết áp cao, bệnh xương khớp hoặc đang hồi phục chấn thương.',
      'Dừng tập ngay nếu thấy đau, chóng mặt, đau ngực hoặc khó thở.',
      'Chức năng đếm rep bằng camera và các công cụ tính chỉ cho kết quả ước tính.' ] },
  },
  affiliate: {
    en: { title: 'Affiliate disclosure', body: [
      'Some links in the Gym A4 shop are affiliate links. If you buy through them, Gym A4 may earn a small commission at no extra cost to you.',
      'Affiliate links are labelled and marked rel="sponsored". Commissions help keep Gym A4 free and ad-free.',
      'Links without the label are ordinary links and earn nothing. Prices are set by each store and shown on its website.' ] },
    vi: { title: 'Công bố affiliate', body: [
      'Một số link trong Cửa hàng Gym A4 là link affiliate. Khi bạn mua qua các link này, Gym A4 có thể nhận hoa hồng nhỏ, giá của bạn không đổi.',
      'Link affiliate được ghi nhãn rõ và gắn rel="sponsored". Hoa hồng giúp Gym A4 luôn miễn phí và không quảng cáo.',
      'Link không có nhãn là link thường, không có hoa hồng. Giá do từng cửa hàng quyết định và hiển thị trên trang của họ.' ] },
  },
};
