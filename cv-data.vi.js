// Vietnamese overlay for cv-data.js. Anything not translated here falls back to the English text.
// Keys are the English names used in cv-data.js. Tech names, project names and job titles stay in English.
const vi = {
  labels: {
    summary: 'Tóm tắt',
    skills: 'Kỹ năng',
    experience: 'Kinh nghiệm làm việc',
    earlier: 'Các dự án trước đó',
    education: 'Học vấn',
    courses: 'Khóa học',
    tech: 'Công nghệ',
    familiar: 'quen thuộc',
    present: 'Hiện tại'
  },

  profile: {
    location: 'Hà Nội, Việt Nam',
    summary: 'Lập trình viên Fullstack với kinh nghiệm vững về Java/Spring, Angular, DevOps và kỹ thuật AI. Có kinh nghiệm xây dựng nền tảng doanh nghiệp, hệ thống IoT, sản phẩm phân tích dữ liệu và các quy trình dữ liệu có hỗ trợ AI.',
    education: {
      school: 'Học viện Kỹ thuật mật mã',
      degree: 'Kỹ sư An toàn thông tin',
      date: '2016 - 2021',
      points: [
        'Hoàn thành chương trình đào tạo toàn diện về an ninh mạng, giao thức mật mã và an toàn hệ thống.',
        'Tham gia các cuộc thi CTF và hội thảo nghiên cứu về an toàn thông tin.',
        'Đồ án tốt nghiệp tập trung xây dựng hệ thống liên lạc web an toàn.',
        'Xây dựng nền tảng vững về lập trình an toàn, ethical hacking và ứng phó sự cố.'
      ]
    }
  },

  skills: {
    'Coding Skills': {
      name: 'Kỹ năng lập trình',
      level: 'Backend, frontend, dữ liệu và kỹ thuật AI'
    },
    'DevOps Skills': {
      name: 'Kỹ năng DevOps',
      level: 'Triển khai, CI/CD, cloud và nền tảng container',
      items: { 'Monitoring': 'Giám sát hệ thống' }
    },
    'Other Professional Skills': {
      name: 'Kỹ năng chuyên môn khác',
      level: 'Phối hợp dự án, lãnh đạo và triển khai',
      items: {
        'Technical leadership': 'Lãnh đạo kỹ thuật',
        'Problem solving': 'Giải quyết vấn đề',
        'System design': 'Thiết kế hệ thống',
        'Documentation': 'Viết tài liệu',
        'Mentoring': 'Hướng dẫn đồng nghiệp',
        'Team collaboration': 'Làm việc nhóm',
        'Requirement analysis': 'Phân tích yêu cầu',
        'Agile workflow': 'Quy trình Agile'
      }
    }
  },

  experiences: {
    'Intelligent Document Management System': {
      highlights: [
        'Phát triển nền tảng quản lý tài liệu đầy đủ chức năng, bao gồm quản lý người dùng, vai trò, phòng ban và quy trình xử lý tài liệu.',
        'Tích hợp pipeline RAG để xử lý tài liệu tải lên qua OCR, tạo embedding và lập chỉ mục cơ sở tri thức.',
        'Xây dựng chatbot dùng LLM hỗ trợ tìm kiếm, tóm tắt, so sánh tài liệu và trả lời câu hỏi theo ngữ cảnh.',
        'Triển khai tính năng dịch đa ngôn ngữ dựa trên từ điển chuyên ngành, giúp tiếp cận tài liệu tiếng nước ngoài dễ hơn.',
        'Thiết kế các dịch vụ backend hỗ trợ xác thực, lưu trữ đối tượng, truy xuất vector, biểu diễn tri thức dạng đồ thị, caching và quản lý dữ liệu quan hệ.'
      ]
    },
    '4G Datacollect for Telecommunications Enterprise': {
      highlights: [
        'Thiết kế và cấu hình pipeline thu thập dữ liệu dựa trên Kafka, tiếp nhận hàng trăm triệu sự kiện giao thức 4G theo thời gian thực.',
        'Phát triển các job Flink ETL bằng Java 21 để ghép các sự kiện giao thức rời rạc thành các luồng truyền thông 4G hoàn chỉnh.',
        'Tính toán các KPI viễn thông từ các luồng đã dựng lại, gồm thời gian thiết lập, tỷ lệ rớt, tỷ lệ thành công và tỷ lệ thất bại theo thời gian và khu vực trạm gốc.',
        'Thiết kế bảng ClickHouse và mô hình nạp dữ liệu cho lưu trữ phân tích thời gian thực khối lượng lớn.',
        'Chịu trách nhiệm triển khai Kubernetes end-to-end cho toàn bộ nền tảng thu thập và xử lý dữ liệu.'
      ]
    },
    'Advanced KPI Analytics Chatbot 2.0': {
      highlights: [
        'Triển khai kiến trúc RAG tích hợp LangChain.',
        'Xây dựng cơ sở tri thức KPI viễn thông tùy biến và quy trình truy xuất.',
        'Tích hợp MCP để truy xuất dữ liệu thời gian thực chính xác và điều phối API.',
        'Cải thiện xử lý ngữ cảnh, độ liên quan của câu trả lời, caching và giám sát.'
      ]
    },
    'Kizukai - Enterprise AI Analytics Platform': {
      highlights: [
        'Thiết kế và triển khai hạ tầng AWS có khả năng mở rộng.',
        'Xây dựng pipeline CI/CD cho việc triển khai microservices.',
        'Phát triển module MetaGPT tự động sinh mã Spark ETL.',
        'Xây dựng API và pipeline xử lý dữ liệu thời gian thực cho các dịch vụ AI.'
      ]
    },
    'Customer Churn Prediction System': {
      highlights: [
        'Thiết kế pipeline ETL tự động bằng Apache Airflow.',
        'Xây dựng quy trình biến đổi, làm sạch dữ liệu và lưu trữ trên AWS S3.',
        'Phát triển mô hình dự đoán, feature engineering, huấn luyện và pipeline đánh giá.'
      ]
    },
    'KPI Analytics Chatbot': {
      highlights: [
        'Xây dựng pipeline NLU tùy biến bằng framework RASA.',
        'Triển khai truy xuất và phân tích nhanh các chỉ số KPI viễn thông.',
        'Tích hợp chatbot với các hệ thống business intelligence.'
      ]
    },
    'IoT Platform for Agriculture 2.0': {
      highlights: [
        'Dẫn dắt nâng cấp nền tảng với cải tiến UI/UX bằng Angular Material.',
        'Triển khai bản đồ tương tác, dashboard báo cáo và hệ thống cảnh báo.',
        'Tối ưu truy vấn cơ sở dữ liệu, caching và đồng bộ dữ liệu thời gian thực.'
      ]
    },
    'Cloud Camera Platform': {
      highlights: [
        'Phát triển tích hợp camera đa nhà cung cấp bằng ThingsBoard và Spring Boot.',
        'Triển khai streaming video thời gian thực với Ant Media Server và WebSocket.',
        'Tích hợp các tính năng thị giác máy tính như nhận diện khuôn mặt, cảnh báo chuyển động và theo dõi đối tượng.'
      ]
    },
    'IoT Platform for Aquaculture': {
      highlights: [
        'Xây dựng nền tảng giám sát IoT có khả năng mở rộng bằng ThingsBoard và Spring Boot.',
        'Phát triển giao diện giám sát thời gian thực bằng Angular và WebSocket.',
        'Tích hợp cảm biến IoT và phân tích chuỗi thời gian trên PostgreSQL.'
      ]
    },
    'Payment Gateway, Fraud Detection, Internal HR System': {
      highlights: [
        'Xử lý các giao dịch cổng thanh toán Google Play khối lượng lớn.',
        'Xây dựng quy trình phát hiện gian lận thời gian thực bằng Node.js và MongoDB.',
        'Phát triển hệ thống nhân sự nội bộ bằng Spring Boot, Angular và MariaDB.'
      ]
    },
    'Internal Research Web Applications': {
      highlights: [
        'Xây dựng ứng dụng web bằng Spring MVC và Node.js.',
        'Triển khai RESTful API và xử lý thời gian thực dựa trên MongoDB.'
      ]
    }
  },

  courses: {
    'Spring Boot Masterclass': {
      items: ['Các khái niệm Spring Boot nâng cao', 'Kiến trúc microservices', 'Bảo mật, kiểm thử và tối ưu hiệu năng']
    },
    'Kubernetes for Developers': {
      items: ['Điều phối container', 'Kiến trúc Kubernetes', 'Tích hợp pipeline CI/CD']
    },
    'Computer Vision and AI': {
      items: ['Xử lý ảnh', 'Học sâu cho thị giác máy tính', 'Ứng dụng AI thực tế']
    },
    'Large Language Models': {
      items: ['Mô hình nền tảng', 'Prompt engineering và fine-tuning', 'Tích hợp LLM vào ứng dụng']
    }
  }
};


// Overlay Vietnamese strings on the base data, falling back to the English text when missing.
function localizeData(base, tr) {
  return {
    profile: { ...base.profile, ...tr.profile },
    skills: base.skills.map(g => {
      const t = tr.skills[g.name] || {};
      return { ...g, name: t.name || g.name, level: t.level || g.level,
        items: g.items.map(i => ({ ...i, name: (t.items && t.items[i.name]) || i.name })) };
    }),
    experiences: base.experiences.map(e => {
      const t = tr.experiences[e.project] || {};
      return { ...e, role: t.role || e.role, highlights: t.highlights || e.highlights,
        date: e.date.replace('Present', tr.labels.present) };
    }),
    courses: base.courses.map(c => {
      const t = tr.courses[c.title] || {};
      return { ...c, title: t.title || c.title, items: t.items || c.items };
    })
  };
}

if (typeof module !== 'undefined') module.exports = { vi, localizeData };
