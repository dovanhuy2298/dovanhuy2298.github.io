// Tech Lead / Team Lead variant of the CV. Only used by scripts/build-cv.js (not by the website).
// For each project: the leadership title is prefixed to the role and one lead-responsibility bullet is put first.
const techlead = {
  tagline: 'Tech Lead & Fullstack Developer / AI Engineer',
  projects: {
    'Intelligent Document Management System': {
      title: 'Tech Lead',
      en: 'Tech Lead: selected the technology stack (Next.js and Java Spring Boot for the core, Python workers for AI processing), defined how the services communicate (the main API hands heavy OCR/embedding jobs to the Python workers asynchronously), and designed the data layer: PostgreSQL for relational data, Qdrant for vectors, Neo4j for the knowledge graph, MinIO for files, Redis for caching.',
      vi: 'Tech Lead: chọn stack công nghệ (Next.js và Java Spring Boot cho lõi hệ thống, worker Python cho xử lý AI), thiết kế cách các dịch vụ giao tiếp (API chính giao các tác vụ nặng như OCR và tạo embedding cho worker Python xử lý bất đồng bộ) và thiết kế tầng dữ liệu: PostgreSQL cho dữ liệu quan hệ, Qdrant cho vector, Neo4j cho đồ thị tri thức, MinIO lưu tệp, Redis làm cache.'
    },
    '4G Datacollect for Telecommunications Enterprise': {
      title: 'Tech Lead',
      en: 'Tech Lead: chose the stack for the collection and correlation layer (Kafka for ingestion, Flink for rebuilding complete flows from decoded protocol messages) and designed its data stores: ClickHouse for the correlated flows and KPIs, PostgreSQL for metadata, Redis for reference-data caching.',
      vi: 'Tech Lead: chọn stack cho tầng thu thập và ghép nối (Kafka để thu thập, Flink để dựng lại luồng hoàn chỉnh từ các bản tin giao thức đã bóc tách) và thiết kế nơi lưu dữ liệu: ClickHouse cho các luồng đã ghép và KPI, PostgreSQL cho metadata, Redis cache dữ liệu tham chiếu.'
    },
    'Advanced KPI Analytics Chatbot 2.0': {
      title: 'Team Lead',
      en: 'Team Lead: reviewed the source code of the Python/FastAPI services and designed the CI/CD pipeline for the chatbot system.',
      vi: 'Team Lead: review mã nguồn các dịch vụ Python/FastAPI và thiết kế CI/CD cho hệ thống chatbot.'
    },
    'Customer Churn Prediction System': {
      title: 'Tech Lead',
      en: 'Tech Lead: chose the stack (Airflow for orchestration, AWS S3 for storage, Pandas and Scikit-learn for processing and modelling, Docker for packaging) and designed the ETL pipeline that turns raw data into cleaned datasets ready for model training.',
      vi: 'Tech Lead: chọn stack (Airflow điều phối, AWS S3 lưu trữ, Pandas và Scikit-learn xử lý và dựng mô hình, Docker đóng gói) và thiết kế pipeline ETL biến dữ liệu thô thành tập dữ liệu đã làm sạch, sẵn sàng huấn luyện mô hình.'
    },
    'KPI Analytics Chatbot': {
      title: 'Team Lead',
      en: 'Team Lead: reviewed the source code of the RASA and FastAPI services and designed the CI/CD pipeline that builds and deploys the Docker images.',
      vi: 'Team Lead: review mã nguồn các dịch vụ RASA và FastAPI, thiết kế CI/CD để build và triển khai các Docker image.'
    },
    'IoT Platform for Agriculture 2.0': {
      title: 'Team Lead',
      en: 'Team Lead: reviewed the code of the Spring Boot microservices and the Angular front end, and designed the CI/CD pipeline for the platform.',
      vi: 'Team Lead: review mã nguồn các microservice Spring Boot và giao diện Angular, thiết kế CI/CD cho nền tảng.'
    },
    'Cloud Camera Platform': {
      title: 'Team Lead',
      en: 'Team Lead: reviewed the code of the Spring Boot microservices and designed the CI/CD pipeline for the platform.',
      vi: 'Team Lead: review mã nguồn các microservice Spring Boot và thiết kế CI/CD cho nền tảng.'
    }
  }
};

// Returns a copy of already-localized data with the lead titles and bullets applied.
function applyTechLead(data, langCode) {
  return {
    ...data,
    profile: { ...data.profile, tagline: techlead.tagline },
    experiences: data.experiences.map(e => {
      const p = techlead.projects[e.project];
      if (!p) return e;
      return { ...e, role: p.title + ' / ' + e.role, highlights: [p[langCode], ...e.highlights] };
    })
  };
}

if (typeof module !== 'undefined') module.exports = { techlead, applyTechLead };
