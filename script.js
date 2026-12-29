{
  // 圖片清單：[檔名, 說明]。要增減作品，改這裡即可。
  const real = [
    ['purse-7693', '三花貓，實拍'],
    ['purse-7694', '橘色虎斑，實拍'],
    ['purse-7691', '深藍白貓，實拍'],
    ['purse-7692', '咖啡白貓，實拍']
  ];
  const mock = [
    ['purse-caramel', '焦糖布丁'],
    ['purse-cocoa', '可可拿鐵'],
    ['purse-choco', '巧克力橙片'],
    ['purse-mango', '芒果奶酪'],
    ['purse-sesame', '芝麻歐蕾'],
    ['life-wrist', '搭配手腕帶，情境示意'],
    ['life-neck', '搭配頸掛繩，情境示意'],
    ['life-bag', '搭配包包，情境示意']
  ];
  const rounds = [
    ['full-tabby-flower', '黃花環與金冠虎斑'],
    ['full-tuxedo', '叼著紫花的黑白貓'],
    ['full-wreath', '花圈貓'],
    ['full-point', '珍珠重點色貓'],
    ['full-tabby-silver', '銀冠虎斑貓'],
    ['full-calico-crown', '紅冠三花貓'],
    ['full-gray-flower', '花環裡的灰白貓'],
    ['full-gray-crown', '紅冠灰貓'],
    ['full-calico-blue', '藍花三花貓'],
    ['full-orange', '金冠橘白貓']
  ];
  const card = ([f, t]) => `<figure><img src="assets/${f}.jpg" alt="${t}" loading="lazy"><figcaption>${t}</figcaption></figure>`;
  const fill = (id, list) => { document.getElementById(id).innerHTML = list.map(card).join(''); };
  fill('real', real);
  fill('mock', mock);
  fill('rounds', rounds);

  const box = document.getElementById('box');
  const big = document.getElementById('big');
  const cap = document.getElementById('cap');
  const open = img => {
    big.src = img.src;
    big.alt = img.alt;
    cap.textContent = img.closest('figure').querySelector('figcaption').textContent;
    box.showModal();
  };
  document.querySelectorAll('figure img').forEach(img => {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.addEventListener('click', () => open(img));
    img.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img); }
    });
  });
  document.getElementById('close').addEventListener('click', () => box.close());
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
}
