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
    ['full-calico-blue', '藍花三花貓'],
    ['full-orange', '金冠橘白貓'],
    ['full-gray-flower', '花環裡的灰白貓'],
    ['full-gray-crown', '紅冠灰貓'],
    ['full-tabby-silver', '銀冠虎斑貓']
  ];
  // 設計稿疊在情境照上：[設計稿, 情境照, 名稱, 調整說明, 設計稿位置]
  const looks = [
    ['tuxedo', 'full-tuxedo', '叼花黑白貓', '桃紅花改成紫花，紅領結換成藍色，搭配紅色布面。', 'tl'],
    ['pineapple', 'full-wreath', '鳳梨貓', '黃色毛邊改用立體繡線，繞著臉繡成一圈。', 'br'],
    ['point', 'full-point', '珍珠重點色貓', '金色項鍊換成真的珠飾，皇冠也加上珍珠。', 'br'],
    ['calico', 'full-calico-crown', '紅冠三花貓', '鈴鐺項圈改成一排珍珠，搭配深藍布面。', 'br']
  ];
  const drafts = [
    ['draft-orange', '金冠橘虎斑'],
    ['draft-clover', '幸運草貓'],
    ['draft-gray', '金冠灰虎斑'],
    ['draft-mandarin', '橘子貓'],
    ['draft-fish', '小魚眼鏡貓'],
    ['draft-bw', '紅項圈黑白貓'],
    ['draft-ginger', '橘白貓']
  ];
  const card = ([f, t]) => `<figure><img src="assets/${f}.${f.startsWith('draft-') ? 'png' : 'jpg'}" alt="${t}" loading="lazy"><figcaption>${t}</figcaption></figure>`;
  const fill = (id, list) => { document.getElementById(id).innerHTML = list.map(card).join(''); };
  fill('real', real);
  fill('mock', mock);
  fill('rounds', rounds);
  fill('drafts', drafts);
  document.getElementById('looks').innerHTML = looks.map(([f, p, t, n, at]) => `<figure><div><img src="assets/${p}.jpg" alt="${t}刺繡項鍊，完整配戴樣貌" loading="lazy"><img class="${at}" src="assets/draft-${f}.png" alt="${t}設計稿" loading="lazy"></div><figcaption><b>${t}</b>${n}</figcaption></figure>`).join('');

  const box = document.getElementById('box');
  const big = document.getElementById('big');
  const cap = document.getElementById('cap');
  const open = img => {
    big.src = img.src;
    big.alt = img.alt;
    big.classList.toggle('sketch', img.src.includes('draft-'));
    cap.textContent = img.closest('figure').querySelector('figcaption').innerText;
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
