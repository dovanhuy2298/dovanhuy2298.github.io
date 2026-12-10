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
    description: 'Mô tả',
    responsibilities: 'Công việc',
    familiar: 'quen thuộc',
    present: 'Hiện tại',
    dob: 'Ngày sinh',
    year: 'năm',
    years: 'năm'
  },

  profile: {
    name: 'Đỗ Văn Huy',
    location: 'Hà Nội, Việt Nam',
    summary: 'Lập trình viên Fullstack với kinh nghiệm vững về Java/Spring, Angular, DevOps và kỹ thuật AI. Có kinh nghiệm xây dựng nền tảng doanh nghiệp, hệ thống IoT, sản phẩm phân tích dữ liệu và các quy trình dữ liệu có hỗ trợ AI.',
    education: {
      school: 'Học viện Kỹ thuật mật mã',
      degree: 'Tốt nghiệp Kỹ sư An toàn thông tin, loại Khá',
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
      level: 'Backend, frontend, dữ liệu và kỹ thuật AI',
      items: { 'Other: Kafka, Redis, RabbitMQ, Apache Airflow, Spark': 'Khác: Kafka, Redis, RabbitMQ, Apache Airflow, Spark' }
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
        'Technical research & solution design': 'Tìm hiểu và đưa ra giải pháp kỹ thuật',
        'Project team leadership': 'Lãnh đạo nhóm dự án',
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
      description: 'Nền tảng doanh nghiệp kết hợp quản lý tài liệu truyền thống với lớp tri thức AI, giúp nhân viên lưu trữ, tìm kiếm và hiểu khối lượng lớn tài liệu nội bộ (kể cả bản scan và tài liệu tiếng nước ngoài) qua tìm kiếm và chat.',
      highlights: [
        'Xây dựng lõi DMS bằng Next.js và Java (Spring Boot): quản lý người dùng, vai trò, phòng ban, tải lên/phiên bản tài liệu, cấu trúc thư mục và phân quyền truy cập, dùng Keycloak cho SSO và phân quyền theo vai trò.',
        'Thiết kế pipeline nạp dữ liệu RAG: tài liệu tải lên đi qua OCR và trích xuất văn bản, chia đoạn, tạo embedding và lập chỉ mục vào Qdrant, chạy bất đồng bộ để việc tải lên vẫn nhanh.',
        'Xây dựng tính năng chatbot dùng LLM cho tìm kiếm, tóm tắt, so sánh tài liệu và trả lời theo ngữ cảnh, dựa trên các đoạn truy xuất được kèm nguồn tham chiếu.',
        'Bổ sung lớp tri thức dạng đồ thị bằng Neo4j để liên kết tài liệu, thực thể và phòng ban, cải thiện truy xuất so với chỉ dùng độ tương đồng vector.',
        'Triển khai dịch đa ngôn ngữ dựa trên từ điển chuyên ngành, giữ thuật ngữ chuyên môn nhất quán trong tài liệu tiếng nước ngoài.',
        'Thiết kế các dịch vụ hỗ trợ: lưu trữ đối tượng MinIO, cache Redis, dữ liệu quan hệ PostgreSQL và các worker AI bằng Python tách riêng khỏi API chính.'
      ]
    },
    '4G Datacollect for Telecommunications Enterprise': {
      description: 'Nền tảng dữ liệu thời gian thực cho nhà mạng viễn thông: thu thập sự kiện báo hiệu 4G thô từ mạng, dựng lại các luồng truyền thông hoàn chỉnh và tính các KPI chất lượng mạng để phân tích theo khu vực và thời gian.',
      highlights: [
        'Thiết kế và cấu hình Kafka (topic, partition, retention, consumer group) để thu thập hàng trăm triệu sự kiện giao thức 4G theo thời gian thực.',
        'Phát triển các job Apache Flink ETL bằng Java 21 để ghép các sự kiện rời rạc thành luồng 4G hoàn chỉnh, xử lý sự kiện đến muộn/sai thứ tự bằng event-time window và keyed state.',
        'Tính các KPI viễn thông từ luồng đã dựng lại: thời gian thiết lập, tỷ lệ rớt, tỷ lệ thành công và thất bại, tổng hợp theo cửa sổ thời gian và khu vực trạm gốc.',
        'Thiết kế schema bảng ClickHouse (partitioning, khóa sắp xếp, materialized aggregate) và nạp dữ liệu theo lô cho truy vấn phân tích thời gian thực khối lượng lớn; dùng PostgreSQL lưu metadata và Redis cache dữ liệu tham chiếu phục vụ quá trình ghép luồng.',
        'Chịu trách nhiệm triển khai Kubernetes end-to-end cho toàn bộ nền tảng: Kafka, Flink, ClickHouse, PostgreSQL và Redis, gồm cấu hình, tính toán tài nguyên và rollout.'
      ]
    },
    'Advanced KPI Analytics Chatbot 2.0': {
      description: 'Thế hệ thứ hai của chatbot KPI viễn thông: chuyển từ NLU dựa trên intent sang trợ lý điều khiển bởi LLM, trả lời câu hỏi nghiệp vụ từ dữ liệu KPI trực tiếp và cơ sở tri thức được tuyển chọn.',
      highlights: [
        'Thiết kế và triển khai kiến trúc RAG với LangChain, gồm prompt template và bộ nhớ hội thoại.',
        'Xây dựng cơ sở tri thức KPI viễn thông tùy biến (định nghĩa chỉ số, công thức, quy tắc nghiệp vụ) cùng quy trình truy xuất trên vector database.',
        'Tích hợp công cụ MCP (Model Context Protocol) để mô hình lấy dữ liệu thời gian thực chính xác và điều phối các API nội bộ thay vì đoán câu trả lời.',
        'Cung cấp dịch vụ qua FastAPI, cải thiện xử lý ngữ cảnh và độ liên quan của câu trả lời trong hội thoại nhiều lượt.',
        'Bổ sung caching Redis và giám sát để giảm độ trễ, giảm số lần gọi LLM lặp lại và theo dõi chất lượng phản hồi.'
      ]
    },
    'Kizukai - Enterprise AI Analytics Platform': {
      description: 'Nền tảng phân tích doanh nghiệp dùng AI sinh tạo để đẩy nhanh công việc dữ liệu cho người dùng nghiệp vụ và chuyên viên phân tích, chạy dạng microservices trên AWS.',
      highlights: [
        'Phát triển module MetaGPT dùng OpenAI API tự động sinh mã Apache Spark ETL từ yêu cầu bằng ngôn ngữ tự nhiên.',
        'Xây dựng API (FastAPI) và pipeline xử lý dữ liệu thời gian thực phục vụ các dịch vụ AI.',
        'Thiết kế API backend bằng Java và Spring Boot cho các tính năng quản lý cơ bản của hệ thống.',
        'Thiết kế và triển khai hạ tầng AWS có khả năng mở rộng cho nền tảng microservices, container được điều phối bằng Kubernetes.',
        'Xây dựng pipeline CI/CD tự động build, kiểm thử và triển khai microservices, đồng thời phụ trách các môi trường từ phát triển đến production.'
      ]
    },
    'Customer Churn Prediction System': {
      description: 'Hệ thống dữ liệu và học máy dự đoán khách hàng viễn thông có nguy cơ rời mạng, giúp đội chăm sóc khách hàng can thiệp sớm.',
      highlights: [
        'Thiết kế pipeline ETL tự động bằng Apache Airflow (DAG theo lịch, retry, quản lý phụ thuộc).',
        'Xây dựng quy trình làm sạch, biến đổi dữ liệu và lưu trữ trên AWS S3.',
        'Phát triển mô hình dự đoán từ đầu đến cuối: feature engineering, huấn luyện, đánh giá và tái sử dụng pipeline để huấn luyện lại.',
        'Đóng gói pipeline bằng Docker để chạy nhất quán giữa các môi trường.'
      ]
    },
    'KPI Analytics Chatbot': {
      description: 'Trợ lý hội thoại cho phép nhân viên viễn thông hỏi các KPI mạng bằng ngôn ngữ tự nhiên thay vì tự dựng báo cáo.',
      highlights: [
        'Xây dựng pipeline NLU tùy biến bằng RASA: intent, entity, slot và dialogue story cho các câu hỏi KPI.',
        'Triển khai truy xuất và phân tích nhanh các chỉ số KPI viễn thông trên PostgreSQL.',
        'Cung cấp action của chatbot qua FastAPI và tích hợp với các hệ thống business intelligence hiện có.',
        'Container hóa dịch vụ bằng Docker để triển khai.'
      ]
    },
    'IoT Platform for Agriculture 2.0': {
      description: 'Bản nâng cấp lớn của nền tảng IoT nông nghiệp thông minh: giám sát cảm biến ngoài đồng và cảnh báo nông dân khi có điều kiện bất thường.',
      highlights: [
        'Dẫn dắt nâng cấp nền tảng, thiết kế lại UI/UX bằng Angular Material.',
        'Triển khai bản đồ tương tác bằng Leaflet hiển thị trang trại, thiết bị và trạng thái cảm biến trực tiếp.',
        'Xây dựng dashboard báo cáo và hệ thống cảnh báo cấu hình được cho các chỉ số cảm biến bất thường.',
        'Tối ưu truy vấn cơ sở dữ liệu, caching và đồng bộ dữ liệu thời gian thực để dashboard luôn mượt khi số thiết bị tăng.'
      ]
    },
    'Cloud Camera Platform': {
      description: 'Nền tảng đám mây để kết nối, xem và quản lý camera nhiều nhà cung cấp tại một nơi, có video trực tiếp và cảnh báo thông minh.',
      highlights: [
        'Phát triển tích hợp camera đa nhà cung cấp trên ThingsBoard và Spring Boot, xử lý nhiều giao thức thiết bị sau một API thống nhất.',
        'Triển khai streaming video thời gian thực với Ant Media Server và WebSocket.',
        'Tích hợp thị giác máy tính bằng OpenCV: nhận diện khuôn mặt, cảnh báo chuyển động và theo dõi đối tượng.',
        'Lưu dữ liệu thiết bị và sự kiện trên PostgreSQL để xem lại lịch sử và cảnh báo.'
      ]
    },
    'IoT Platform for Aquaculture': {
      description: 'Nền tảng giám sát IoT cho trang trại cá, tôm: theo dõi cảm biến chất lượng nước theo thời gian thực và hỗ trợ ra quyết định dựa trên dữ liệu.',
      highlights: [
        'Xây dựng backend giám sát IoT có khả năng mở rộng bằng ThingsBoard và Spring Boot.',
        'Phát triển giao diện giám sát thời gian thực bằng Angular và WebSocket, hiển thị giá trị cảm biến và biểu đồ trực tiếp.',
        'Tích hợp cảm biến IoT và xây dựng phân tích chuỗi thời gian trên PostgreSQL cho xu hướng lịch sử.'
      ]
    },
    'Payment Gateway, Fraud Detection, Internal HR System': {
      description: 'Ba dự án đầu tiên về thanh toán, an toàn và công cụ nội bộ: cổng thanh toán Google Play, quy trình phát hiện gian lận và hệ thống nhân sự nội bộ. Vai trò tập trung vào bảo trì và hỗ trợ vận hành.',
      highlights: [
        'Bảo trì cổng thanh toán Google Play khối lượng lớn (Spring Boot): điều tra, xử lý các lỗi giao dịch phát sinh trên môi trường vận hành, giữ cho việc xử lý thanh toán ổn định.',
        'Bảo trì quy trình phát hiện gian lận thời gian thực (Node.js, MongoDB): xử lý sự cố và sửa các lỗi phát sinh trong quá trình vận hành.',
        'Bảo trì hệ thống nhân sự nội bộ (Spring Boot, Angular, MariaDB): xử lý các lỗi người dùng báo và các vấn đề phát sinh khi vận hành.'
      ]
    },
    'Internal Research Web Applications': {
      description: 'Các dự án nghiên cứu thời gian thực tập, dùng để làm quen công nghệ của công ty và dựng thử ứng dụng web.',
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
      return { ...e, role: t.role || e.role, description: t.description || e.description, highlights: t.highlights || e.highlights,
        date: e.date.replace('Present', tr.labels.present) };
    }),
    courses: base.courses.map(c => {
      const t = tr.courses[c.title] || {};
      return { ...c, title: t.title || c.title, items: t.items || c.items };
    })
  };
}

if (typeof module !== 'undefined') module.exports = { vi, localizeData };
