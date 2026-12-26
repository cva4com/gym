// Nội dung trang pháp lý (T23, AC-24, AC-29, AC-30). Bản nháp, cần anh/chị đọc lại trước khi ra mắt.
import { SITE_CONFIG } from '../config/site';

type Doc = { title: string; body: string[]; updated?: string };
type Block =
  | { kind: 'h2'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'p'; parts: { text: string; href?: string }[] }
  | { kind: 'report' };

/** Đổi các dòng nội dung thành khối: '## ' tiêu đề, '- ' danh sách, '{report}' nút báo sai, [chữ](đường dẫn) là link. */
export function blocks(body: string[]): Block[] {
  const out: Block[] = [];
  for (const line of body) {
    const last = out[out.length - 1];
    if (line.startsWith('## ')) out.push({ kind: 'h2', text: line.slice(3) });
    else if (line.startsWith('- ')) last?.kind === 'ul' ? last.items.push(line.slice(2)) : out.push({ kind: 'ul', items: [line.slice(2)] });
    else if (line === '{report}') out.push({ kind: 'report' });
    else {
      // split giữ nhóm: [chữ, link-chữ, link, chữ, ...]
      const s = line.split(/\[([^\]]+)\]\(([^)]+)\)/);
      const parts: { text: string; href?: string }[] = [];
      for (let i = 0; i < s.length; i += 3) {
        if (s[i]) parts.push({ text: s[i] });
        if (s[i + 1]) parts.push({ text: s[i + 1], href: s[i + 2] });
      }
      out.push({ kind: 'p', parts });
    }
  }
  return out;
}

/** Đoạn về kênh báo sai ở trang Quyền riêng tư: chữ theo kênh đang cấu hình (Facebook hoặc Google Form), chưa bật thì không có. */
const reportPrivacy = (title: string, facebook: string, form: string) =>
  SITE_CONFIG.reportFormUrl ? [title, SITE_CONFIG.reportFormUrl.includes('facebook.com') ? facebook : form] : [];
export const LEGAL: Record<'about' | 'privacy' | 'disclaimer' | 'affiliate' | 'accuracy', { en: Doc; vi: Doc }> = {
  about: {
    en: { title: 'About Gym A4', updated: '2026-12-26', body: [
      'Gym A4 is a free web app with workouts you can do anywhere: at home, at the office, in the park or at the gym.',
      'There are no accounts and no login. Settings and your workout log stay on your own device.',
      'Articles are drafted with the help of AI; the parts a person has reviewed are marked as such. Translations into other languages are machine-made at first and marked as such until a native speaker reviews them.',
      '## Contact', 'Found a mistake or a bad translation? Open an issue at github.com/cva4com/gym.' ] },
    vi: { title: 'Giới thiệu Gym A4', updated: '2026-12-26', body: [
      'Gym A4 là web app miễn phí hướng dẫn tập luyện ở mọi nơi: ở nhà, văn phòng, công viên hay phòng gym.',
      'Không có tài khoản, không cần đăng nhập. Cài đặt và nhật ký tập chỉ lưu trên máy của bạn.',
      'Bài viết được soạn với sự hỗ trợ của AI; phần đã có người duyệt được ghi rõ. Bản dịch sang ngôn ngữ khác ban đầu là dịch máy và được ghi rõ cho đến khi người bản xứ duyệt.',
      '## Liên hệ', 'Thấy nội dung sai hoặc bản dịch chưa tốt? Hãy tạo issue tại github.com/cva4com/gym.' ] },
  },
  privacy: {
    en: { title: 'Privacy policy', body: [
      'Gym A4 has no login and does not collect your name, email or other personal information.',
      '## Data on your device', 'Your theme, language, illustration choice, shop country, training plan, workout log, last calorie result and ticked shopping items are stored in your browser (localStorage / IndexedDB). Pages you open are also saved so they work offline. You can delete them at any time by clearing site data. When you share a plan, the plan itself is inside the link you send. We do not store it, and anyone who has the link can see it.',
      '## Camera', 'The rep counter uses your camera only after you allow it. Video frames are processed entirely on your device and are never uploaded or recorded.',
      '## Statistics', 'We use Google Analytics to count visits. Google receives your IP address, the page address and normal browser information, and sets the cookies _ga and _ga_* (kept for up to 2 years) to tell visits apart. Your workout log, training plan and camera images are never sent. You can block or delete these cookies in your browser settings; the app works the same without them.',
      ...reportPrivacy('## Reporting a mistake', 'The report button opens the Gym A4 Facebook page (facebook.com/CVA4com). What you send there goes through Facebook under Meta\u2019s privacy policy, and comments or posts there are public. Please do not include personal health information.', 'The report button opens a Google Forms page. Only what you type there is sent to us, through Google, under Google\u2019s privacy policy. Please do not include personal health information.'),
      '## Third parties', 'Videos are embedded from YouTube (privacy-enhanced mode) and only load when you tap play. Shop links lead to third-party stores with their own privacy policies.' ] },
    vi: { title: 'Chính sách quyền riêng tư', body: [
      'Gym A4 không có đăng nhập và không thu thập tên, email hay thông tin cá nhân của bạn.',
      '## Dữ liệu trên máy của bạn', 'Theme, ngôn ngữ, lựa chọn hình minh họa, quốc gia mua sắm, lịch tập, nhật ký tập, kết quả tính calo gần nhất và các món đi chợ đã đánh dấu được lưu trong trình duyệt (localStorage / IndexedDB). Các trang bạn mở cũng được lưu để dùng khi không có mạng. Bạn có thể xóa bất cứ lúc nào bằng cách xóa dữ liệu trang web. Khi bạn chia sẻ lịch tập, lịch nằm ngay trong link bạn gửi. Chúng tôi không lưu lịch đó, và ai có link đều xem được.',
      '## Camera', 'Chức năng đếm rep chỉ dùng camera sau khi bạn cho phép. Hình ảnh được xử lý hoàn toàn trên máy, không bao giờ được tải lên hay ghi lại.',
      '## Thống kê', 'Chúng tôi dùng Google Analytics để đếm lượt truy cập. Google nhận địa chỉ IP, địa chỉ trang và thông tin trình duyệt thông thường của bạn, đồng thời đặt cookie _ga và _ga_* (lưu tối đa 2 năm) để phân biệt các lượt truy cập. Nhật ký tập, lịch tập và hình ảnh camera không bao giờ được gửi đi. Bạn có thể chặn hoặc xóa các cookie này trong cài đặt trình duyệt; app vẫn dùng được bình thường.',
      ...reportPrivacy('## Báo thông tin sai', 'Nút báo sai mở trang Facebook của Gym A4 (facebook.com/CVA4com). Những gì bạn gửi ở đó đi qua Facebook theo chính sách quyền riêng tư của Meta, còn bình luận và bài đăng thì ai cũng xem được. Đừng gửi thông tin sức khỏe riêng của bạn.', 'Nút báo sai mở một biểu mẫu Google Forms. Chỉ những gì bạn điền ở đó được gửi cho chúng tôi, qua Google, theo chính sách quyền riêng tư của Google. Đừng gửi thông tin sức khỏe riêng của bạn.'),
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
  accuracy: {
    en: { title: 'For reference only', updated: '2026-12-26', body: [
      'Gym A4 tries to get things right, but it can still be wrong. This page says how the content is made, where its limits are and how to report a mistake.',
      '## How the content is made', 'Exercises, explanations and translations are drafted by AI, based on the sources listed at the end of an exercise where there are any. Content is marked as reviewed only after a qualified person has read it.',
      '## Right and wrong form pictures',
      '- The pictures are 3D models made by Gym A4, not photos. Joint angles and depth are approximate.',
      '- The lines help you spot what to look at. They are not measurements.',
      '- "Wrong" means a common mistake worth avoiding. Doing it once does not mean you will get hurt, and doing it right does not remove all risk.',
      '- Height, flexibility and past injuries make the best position slightly different for each person.',
      '## Sources', 'We prefer health authorities, universities, coach education bodies and published research. Sources can disagree or change over time, so each one shows the date we viewed it.',
      'Photos and videos of real people belong to their authors. Being listed as a source does not mean they partner with or endorse Gym A4.',
      '## Your health', 'Nothing here replaces a doctor, physiotherapist or in-person coach. Stop if you feel pain, dizziness, chest pain or shortness of breath. See also the [medical disclaimer](legal/disclaimer).',
      '## Report a mistake', 'Please tell us:',
      '- Which exercise or page', '- What is wrong, and what you think is right', '- A source, if you have one',
      'Do not send your own health information. We will check, then fix or hide the wrong part.',
      '{report}',
      '## Do you own a photo or video?', 'If you want the credit changed or your photo or video removed, use the report button above.' ] },
    vi: { title: 'Thông tin chỉ để tham khảo', updated: '2026-12-26', body: [
      'Gym A4 cố gắng viết đúng, nhưng vẫn có thể sai. Trang này nói rõ nội dung được làm ra thế nào, giới hạn ở đâu và cách báo khi bạn thấy chỗ sai.',
      '## Nội dung được làm ra thế nào', 'Bài tập, lời giải thích và bản dịch do AI soạn, dựa trên các nguồn ghi ở cuối bài nếu bài có. Phần nào chỉ được ghi là đã duyệt sau khi có người có chuyên môn đọc lại.',
      '## Hình tư thế đúng và sai',
      '- Hình là người mẫu 3D do Gym A4 dựng, không phải ảnh chụp. Góc khớp và độ sâu chỉ gần đúng.',
      '- Đường kẻ giúp bạn nhìn nhanh chỗ cần chú ý, không phải số đo.',
      '- "Sai" nghĩa là lỗi thường gặp nên tránh. Làm sai một lần không có nghĩa là bạn sẽ bị chấn thương, và làm đúng cũng không bảo đảm hết rủi ro.',
      '- Chiều cao, độ dẻo và chấn thương cũ khiến tư thế hợp với mỗi người hơi khác nhau.',
      '## Nguồn tham khảo', 'Chúng tôi ưu tiên cơ quan y tế, trường đại học, tổ chức đào tạo huấn luyện viên và nghiên cứu đã công bố. Các nguồn có thể không thống nhất với nhau hoặc thay đổi theo thời gian, nên mỗi nguồn có ghi ngày xem.',
      'Ảnh và video người thật thuộc về tác giả của chúng. Có tên trong danh sách nguồn không có nghĩa là họ hợp tác hay bảo chứng cho Gym A4.',
      '## Sức khỏe của bạn', 'Nội dung ở đây không thay thế bác sĩ, chuyên viên vật lý trị liệu hay huấn luyện viên trực tiếp. Dừng tập nếu thấy đau, chóng mặt, đau ngực hoặc khó thở. Xem thêm trang [Miễn trừ trách nhiệm y tế](legal/disclaimer).',
      '## Báo thông tin sai', 'Hãy cho chúng tôi biết:',
      '- Bài tập hoặc trang nào', '- Chỗ nào sai, và theo bạn thế nào mới đúng', '- Nguồn, nếu bạn có',
      'Đừng gửi thông tin sức khỏe riêng của bạn. Chúng tôi sẽ xem lại, sửa hoặc tạm ẩn phần bị sai.',
      '{report}',
      '## Bạn là chủ của ảnh hoặc video?', 'Nếu bạn muốn sửa cách ghi tên hoặc gỡ ảnh, video của mình, hãy dùng nút Gửi báo cáo ở trên.' ] },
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
