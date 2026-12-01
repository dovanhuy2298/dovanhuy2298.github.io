(() => {
  const $ = id => document.getElementById(id);
  const num = (id, fallback) => {
    const v = parseFloat($(id).value);
    return Number.isFinite(v) && v >= 0 ? v : fallback;
  };
  const fmt = (n, digits = 2) => n.toLocaleString(Tool.lang(), { maximumFractionDigits: digits });

  function calculate() {
    const msgs = num('msgs', 0);
    const sizeKb = num('sizeKb', 0);
    const perProducer = Math.max(num('prodPart', 10), 0.001);
    const perConsumer = Math.max(num('consPart', 20), 0.001);
    const rf = Math.max(Math.round(num('rf', 3)), 1);
    const retention = num('retention', 7);
    const brokers = Math.max(Math.round(num('brokers', 3)), 1);
    const groups = Math.max(Math.round(num('groups', 1)), 0);
    const comp = Math.min(Math.max(num('comp', 1), 0.01), 1);
    const headroom = num('headroom', 30) / 100;

    const raw = (msgs * sizeKb) / 1024;      // MB/s produced, uncompressed
    const wire = raw * comp;                  // MB/s after compression
    const planned = wire * (1 + headroom);    // MB/s we size partitions for

    const forProducers = Math.ceil(planned / perProducer);
    const forConsumers = Math.ceil(planned / perConsumer);
    const partitions = Math.max(forProducers, forConsumers, 1);
    const rounded = Math.ceil(partitions / brokers) * brokers;

    const tb = (wire * 86400 * retention * rf) / (1024 * 1024);
    const tbHeadroom = tb * (1 + headroom);

    const ingress = wire;                     // producers -> leaders
    const replication = wire * (rf - 1);      // leaders -> followers
    const egress = wire * groups;             // leaders -> consumer groups
    const mbit = mb => mb * 8;

    $('rfWarn').classList.toggle('hidden', rf <= brokers);
    $('rRaw').textContent = fmt(raw);
    $('rWire').textContent = fmt(wire);
    $('rPartitions').textContent = fmt(partitions, 0);
    $('rPartitionsNote').textContent = Tool.t('partitionsNote')
      .replace('{p}', fmt(forProducers, 0)).replace('{c}', fmt(forConsumers, 0)).replace('{r}', fmt(rounded, 0)).replace('{b}', fmt(brokers, 0));
    $('rStorage').textContent = fmt(tb) + ' TB';
    $('rStorageHead').textContent = fmt(tbHeadroom) + ' TB';
    $('rStoragePer').textContent = fmt(tbHeadroom / brokers) + ' TB';
    $('rIn').textContent = `${fmt(ingress)} MB/s · ${fmt(mbit(ingress), 0)} Mbit/s`;
    $('rRepl').textContent = `${fmt(replication)} MB/s · ${fmt(mbit(replication), 0)} Mbit/s`;
    $('rOut').textContent = `${fmt(egress)} MB/s · ${fmt(mbit(egress), 0)} Mbit/s`;
    $('rBrokerIn').textContent = `${fmt((ingress + replication) / brokers)} MB/s`;
    $('rBrokerOut').textContent = `${fmt((replication + egress) / brokers)} MB/s`;
  }

  Tool.init({
    en: {
      title: 'Kafka Sizing Calculator - Do Van Huy',
      description: 'Estimate Kafka partitions, disk storage and network traffic from message rate, message size, replication factor and retention. Runs in your browser.',
      h1: 'Kafka Sizing Calculator',
      intro: 'A quick first estimate of how many partitions, how much disk and how much network a topic needs, from your message rate, size, replication and retention.',
      inputs: 'Workload', cluster: 'Cluster & limits',
      msgsL: 'Messages per second', sizeL: 'Average message size (KB)',
      compL: 'Compression ratio (compressed / original)', compHint: '1 = no compression, 0.4 = 60% smaller',
      rfL: 'Replication factor', retL: 'Retention (days)', brokersL: 'Brokers', groupsL: 'Consumer groups reading the topic',
      prodL: 'Producer throughput per partition (MB/s)', consL: 'Consumer throughput per partition (MB/s)',
      headL: 'Headroom (%)',
      rfWarn: 'The replication factor cannot be larger than the number of brokers.',
      results: 'Results', rawL: 'Incoming data (uncompressed)', wireL: 'Data after compression',
      partitionsL: 'Partitions', partitionsNote: 'Producers need {p}, consumers need {c}. Rounded to a multiple of {b} brokers: {r}.',
      storage: 'Storage', storageL: 'Disk for retention (all replicas)', storageHeadL: 'With headroom', storagePerL: 'Per broker (with headroom)',
      network: 'Network', inL: 'Producer ingress', replL: 'Replication traffic', outL: 'Consumer egress',
      brokerInL: 'Inbound per broker (average)', brokerOutL: 'Outbound per broker (average)',
      formulas: 'How it is calculated',
      f1: 'Throughput (MB/s) = messages per second × message size ÷ 1024, then × compression ratio and × (1 + headroom).',
      f2: 'Partitions = max( throughput ÷ producer throughput per partition , throughput ÷ consumer throughput per partition ), rounded up.',
      f3: 'Storage = throughput × 86,400 s × retention days × replication factor.',
      f4: 'Network: ingress = throughput; replication = throughput × (RF - 1); egress = throughput × consumer groups.',
      disclaimer: 'The per-partition defaults (10 MB/s producer, 20 MB/s consumer) are common rules of thumb, not guarantees. Benchmark your own hardware, message format and consumer logic before sizing a real cluster.'
    },
    vi: {
      title: 'Máy tính kích thước cụm Kafka - Do Van Huy',
      description: 'Ước lượng số partition, dung lượng ổ đĩa và băng thông mạng của Kafka từ tốc độ message, kích thước message, replication factor và thời gian lưu giữ. Chạy trên trình duyệt.',
      h1: 'Máy tính kích thước cụm Kafka',
      intro: 'Ước lượng nhanh một topic cần bao nhiêu partition, bao nhiêu ổ đĩa và băng thông, dựa trên tốc độ message, kích thước, replication và thời gian lưu giữ.',
      inputs: 'Khối lượng công việc', cluster: 'Cụm & giới hạn',
      msgsL: 'Số message mỗi giây', sizeL: 'Kích thước message trung bình (KB)',
      compL: 'Tỷ lệ nén (sau nén / gốc)', compHint: '1 = không nén, 0.4 = nhỏ đi 60%',
      rfL: 'Replication factor', retL: 'Thời gian lưu giữ (ngày)', brokersL: 'Số broker', groupsL: 'Số consumer group đọc topic',
      prodL: 'Throughput producer mỗi partition (MB/s)', consL: 'Throughput consumer mỗi partition (MB/s)',
      headL: 'Dự phòng (%)',
      rfWarn: 'Replication factor không thể lớn hơn số broker.',
      results: 'Kết quả', rawL: 'Dữ liệu vào (chưa nén)', wireL: 'Dữ liệu sau nén',
      partitionsL: 'Số partition', partitionsNote: 'Producer cần {p}, consumer cần {c}. Làm tròn lên bội của {b} broker: {r}.',
      storage: 'Lưu trữ', storageL: 'Ổ đĩa cho thời gian lưu giữ (mọi replica)', storageHeadL: 'Có dự phòng', storagePerL: 'Mỗi broker (có dự phòng)',
      network: 'Mạng', inL: 'Luồng vào từ producer', replL: 'Lưu lượng replication', outL: 'Luồng ra tới consumer',
      brokerInL: 'Chiều vào mỗi broker (trung bình)', brokerOutL: 'Chiều ra mỗi broker (trung bình)',
      formulas: 'Cách tính',
      f1: 'Throughput (MB/s) = số message mỗi giây × kích thước message ÷ 1024, rồi × tỷ lệ nén và × (1 + dự phòng).',
      f2: 'Số partition = max( throughput ÷ throughput producer mỗi partition , throughput ÷ throughput consumer mỗi partition ), làm tròn lên.',
      f3: 'Lưu trữ = throughput × 86.400 giây × số ngày lưu giữ × replication factor.',
      f4: 'Mạng: luồng vào = throughput; replication = throughput × (RF - 1); luồng ra = throughput × số consumer group.',
      disclaimer: 'Các giá trị mặc định mỗi partition (producer 10 MB/s, consumer 20 MB/s) chỉ là quy tắc kinh nghiệm thường dùng, không phải cam kết. Hãy tự benchmark phần cứng, định dạng message và logic consumer trước khi tính cho cụm thật.'
    },
    onLang: () => { if ($('msgs')) calculate(); },
    ready: () => {
      document.querySelectorAll('input[data-calc]').forEach(el => el.addEventListener('input', calculate));
      calculate();
    }
  });
})();
