(() => {
  const $ = id => document.getElementById(id);
  const CDN = 'https://cdn.jsdelivr.net/npm/gpt-tokenizer@2.9.0/esm/encoding/';
  const MAX_SHOWN = 100;
  const loaded = {}; // encoding name -> Promise<module>

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const fmt = n => n.toLocaleString(Tool.lang());

  const SAMPLE = {
    en: 'Retrieval-Augmented Generation (RAG) lets a language model answer questions using your own documents. The documents are split into chunks, each chunk is turned into an embedding, and the most relevant chunks are retrieved at question time and added to the prompt.\n\nChunk size is a trade-off. Small chunks are precise but may lose context; large chunks keep context but dilute the match and cost more tokens. A small overlap between neighbouring chunks keeps sentences that fall on a boundary from being cut off from their meaning.\n\nTry changing the chunk size and the overlap to see how the same text is split.',
    vi: 'Retrieval-Augmented Generation (RAG) cho phép mô hình ngôn ngữ trả lời câu hỏi dựa trên tài liệu của riêng bạn. Tài liệu được cắt thành các chunk, mỗi chunk được chuyển thành embedding, và các chunk liên quan nhất được truy xuất lúc đặt câu hỏi rồi đưa vào prompt.\n\nKích thước chunk là một sự đánh đổi. Chunk nhỏ thì chính xác nhưng dễ mất ngữ cảnh; chunk lớn giữ được ngữ cảnh nhưng làm loãng độ khớp và tốn nhiều token hơn. Một phần chồng lấp nhỏ giữa các chunk liền kề giúp những câu nằm ngay ranh giới không bị cắt rời khỏi ý nghĩa.\n\nHãy thử đổi kích thước chunk và độ chồng lấp để xem cùng một đoạn văn được cắt như thế nào.'
  };

  const loadEncoding = name => {
    if (!loaded[name]) loaded[name] = import(CDN + name + '.js');
    return loaded[name];
  };

  let token = 0; // guards against out-of-order async renders

  async function render() {
    const mine = ++token;
    const text = $('text').value;
    const name = $('encoding').value;
    const status = $('libStatus');
    status.textContent = '';

    let mod;
    try {
      status.textContent = Tool.t('loadingLib');
      mod = await loadEncoding(name);
      status.textContent = '';
    } catch (e) {
      loaded[name] = null;
      status.textContent = Tool.t('libError');
      return;
    }
    if (mine !== token) return;

    const tokens = text ? mod.encode(text) : [];
    const words = (text.trim().match(/\S+/g) || []).length;
    $('sTokens').textContent = fmt(tokens.length);
    $('sChars').textContent = fmt(text.length);
    $('sWords').textContent = fmt(words);
    $('sRatio').textContent = tokens.length ? (text.length / tokens.length).toFixed(2) : '0';

    const price = parseFloat($('price').value);
    $('costOut').textContent = price > 0 ? '$' + ((tokens.length / 1e6) * price).toFixed(price * tokens.length < 1e6 ? 6 : 4) : '-';

    const size = Math.max(1, parseInt($('size').value, 10) || 1);
    let overlap = Math.max(0, parseInt($('overlap').value, 10) || 0);
    const bad = overlap >= size;
    $('overlapWarn').classList.toggle('hidden', !bad);
    if (bad) overlap = size - 1;
    const step = size - overlap;

    const list = $('chunks');
    if (!tokens.length) { lastChunks = []; list.innerHTML = `<p class="text-sm text-muted-foreground">${Tool.t('empty')}</p>`; $('chunkSummary').textContent = ''; return; }

    const chunks = [];
    for (let start = 0; start < tokens.length; start += step) {
      const slice = tokens.slice(start, start + size);
      const cut = start > 0 ? Math.min(overlap, slice.length) : 0;
      chunks.push({ count: slice.length, overlapText: cut ? mod.decode(slice.slice(0, cut)) : '', rest: mod.decode(slice.slice(cut)), overlapCount: cut });
      if (start + size >= tokens.length) break;
    }
    lastChunks = chunks.map(c => c.overlapText + c.rest);

    const stored = chunks.reduce((sum, c) => sum + c.count, 0);
    $('chunkSummary').textContent = Tool.t('chunkSummary').replace('{n}', fmt(chunks.length)).replace('{total}', fmt(stored));

    list.innerHTML = chunks.slice(0, MAX_SHOWN).map((c, i) => `
      <article class="cv-card p-4">
        <div class="mb-2 flex items-center justify-between gap-3">
          <span class="badge">#${i + 1}</span>
          <span class="text-xs text-muted-foreground">${fmt(c.count)} ${Tool.t('tokens')}${c.overlapCount ? ` · ${fmt(c.overlapCount)} ${Tool.t('overlapTokens')}` : ''}</span>
        </div>
        <p class="whitespace-pre-wrap break-words text-sm leading-6">${c.overlapText ? `<span class="mark-overlap">${esc(c.overlapText)}</span>` : ''}${esc(c.rest)}</p>
      </article>`).join('') +
      (chunks.length > MAX_SHOWN ? `<p class="text-sm text-muted-foreground">${Tool.t('truncated').replace('{n}', MAX_SHOWN)}</p>` : '');
  }

  let lastChunks = [];
  let timer = null;
  const schedule = () => { clearTimeout(timer); timer = setTimeout(render, 200); };

  Tool.init({
    en: {
      title: 'LLM Token Counter & RAG Chunk Preview - Do Van Huy',
      description: 'Count tokens for GPT-style tokenizers and preview how your text is split into overlapping chunks for RAG. Runs in your browser; nothing is uploaded.',
      h1: 'LLM Token Counter & RAG Chunk Preview',
      intro: 'Paste text to count its tokens, then choose a chunk size and overlap to see exactly how a RAG pipeline would split it. The highlighted part of each chunk is the overlap shared with the previous one.',
      textLabel: 'Text', textPh: 'Paste or type text here...', sample: 'Load sample',
      encLabel: 'Tokenizer', encCl: 'cl100k_base (GPT-4, GPT-3.5, embeddings)', encO: 'o200k_base (GPT-4o)',
      sTokensL: 'Tokens', sCharsL: 'Characters', sWordsL: 'Words', sRatioL: 'Chars per token',
      priceLabel: 'Price per 1M input tokens (USD, optional)', costLabel: 'Estimated input cost',
      chunkTitle: 'Chunking', sizeLabel: 'Chunk size (tokens)', overlapLabel: 'Overlap (tokens)',
      overlapWarn: 'Overlap must be smaller than the chunk size; using size - 1.',
      chunkSummary: '{n} chunks · {total} tokens in total including overlap', tokens: 'tokens', overlapTokens: 'overlap',
      truncated: 'Showing the first {n} chunks.', empty: 'Add some text to see the chunks.',
      loadingLib: 'Loading the tokenizer...', libError: 'Could not load the tokenizer from the CDN. Check your connection and retry.',
      copyChunks: 'Copy chunks as JSON',
      note: 'Token counts match OpenAI-style tokenizers. Other models (Claude, Llama, Gemini) tokenize differently, so treat these numbers as an estimate for them. With non-English text such as Vietnamese, a token boundary can fall inside a single character, so a chunk may start or end mid-word; real pipelines usually also split on sentence or paragraph boundaries.'
    },
    vi: {
      title: 'Đếm token LLM & xem trước chunk RAG - Do Van Huy',
      description: 'Đếm token theo tokenizer kiểu GPT và xem trước văn bản được cắt thành các chunk chồng lấp cho RAG. Chạy trên trình duyệt, không tải dữ liệu lên đâu cả.',
      h1: 'Đếm token LLM & xem trước chunk RAG',
      intro: 'Dán văn bản để đếm token, rồi chọn kích thước chunk và độ chồng lấp để xem pipeline RAG sẽ cắt chính xác ra sao. Phần được tô sáng ở mỗi chunk là phần chồng lấp với chunk trước.',
      textLabel: 'Văn bản', textPh: 'Dán hoặc nhập văn bản vào đây...', sample: 'Nạp văn bản mẫu',
      encLabel: 'Tokenizer', encCl: 'cl100k_base (GPT-4, GPT-3.5, embedding)', encO: 'o200k_base (GPT-4o)',
      sTokensL: 'Token', sCharsL: 'Ký tự', sWordsL: 'Từ', sRatioL: 'Ký tự mỗi token',
      priceLabel: 'Giá mỗi 1 triệu token đầu vào (USD, không bắt buộc)', costLabel: 'Chi phí đầu vào ước tính',
      chunkTitle: 'Chia chunk', sizeLabel: 'Kích thước chunk (token)', overlapLabel: 'Chồng lấp (token)',
      overlapWarn: 'Chồng lấp phải nhỏ hơn kích thước chunk; đang dùng size - 1.',
      chunkSummary: '{n} chunk · tổng {total} token (tính cả phần chồng lấp)', tokens: 'token', overlapTokens: 'chồng lấp',
      truncated: 'Đang hiển thị {n} chunk đầu tiên.', empty: 'Hãy nhập văn bản để xem các chunk.',
      loadingLib: 'Đang tải tokenizer...', libError: 'Không tải được tokenizer từ CDN. Kiểm tra kết nối rồi thử lại.',
      copyChunks: 'Sao chép chunk dạng JSON',
      note: 'Số token khớp với tokenizer kiểu OpenAI. Các model khác (Claude, Llama, Gemini) tách token khác đi, nên với chúng hãy coi đây là số ước lượng. Với văn bản không phải tiếng Anh như tiếng Việt, ranh giới token có thể rơi vào giữa một ký tự, nên chunk có thể bắt đầu hoặc kết thúc giữa từ; pipeline thực tế thường còn cắt theo câu hoặc đoạn văn.'
    },
    onLang: () => { if ($('text')) schedule(); },
    ready: () => {
      ['text', 'size', 'overlap', 'price'].forEach(id => $(id).addEventListener('input', schedule));
      $('encoding').addEventListener('change', render);
      $('sampleBtn').addEventListener('click', () => { $('text').value = SAMPLE[Tool.lang()]; render(); });
      Tool.copyButton($('copyChunks'), () => JSON.stringify(lastChunks, null, 2));
      $('text').value = SAMPLE[Tool.lang()];
      render();
    }
  });
})();
