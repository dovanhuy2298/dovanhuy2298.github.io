// Tool catalogue for the tools index.
const toolsList = [
  {
    file: 'rag.html', icon: 'fa-solid fa-scissors',
    title: { en: 'LLM Token Counter & RAG Chunk Preview', vi: 'Đếm token LLM & xem trước chunk RAG' },
    desc: {
      en: 'Count tokens and see exactly how your text is split into overlapping chunks for RAG.',
      vi: 'Đếm token và xem văn bản được cắt thành các chunk chồng lấp ra sao khi làm RAG.'
    }
  },
  {
    file: 'kafka.html', icon: 'fa-solid fa-diagram-project',
    title: { en: 'Kafka Sizing Calculator', vi: 'Máy tính kích thước cụm Kafka' },
    desc: {
      en: 'Estimate partitions, storage and network traffic from your throughput and retention.',
      vi: 'Ước lượng số partition, dung lượng lưu trữ và băng thông mạng từ throughput và thời gian lưu giữ.'
    }
  },
  {
    file: 'jwt.html', icon: 'fa-solid fa-key',
    title: { en: 'JWT Decoder & Verifier', vi: 'Giải mã & xác minh JWT' },
    desc: {
      en: 'Decode a JSON Web Token, read its claims and verify HS256/384/512 signatures.',
      vi: 'Giải mã JSON Web Token, đọc các claim và xác minh chữ ký HS256/384/512.'
    }
  },
  {
    file: 'bcrypt.html', icon: 'fa-solid fa-lock',
    title: { en: 'bcrypt Hash & Verify', vi: 'Tạo & kiểm tra hash bcrypt' },
    desc: {
      en: 'Generate bcrypt hashes with a chosen cost factor and check a password against a hash.',
      vi: 'Tạo hash bcrypt với cost tùy chọn và kiểm tra mật khẩu có khớp với hash không.'
    }
  },
  {
    file: 'thue.html', icon: 'fa-solid fa-receipt',
    title: { en: 'Simple Tax for Individuals (Vietnam 2026)', vi: 'Thuế đơn giản cho người dân (2026)' },
    desc: {
      en: 'Personal income tax on salary (gross/net), household business tax and tax on other income under the 2026 Vietnamese rules.',
      vi: 'Tính thuế TNCN từ tiền lương (gross/net), thuế hộ kinh doanh và thuế thu nhập khác theo luật Việt Nam 2026.'
    }
  }
];
