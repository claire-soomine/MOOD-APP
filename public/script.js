// script.js

// 情绪映射表：滑块值 -> 文字 + emoji
const moodMap = {
  1: { text: '低落', emoji: '😞' },
  2: { text: '焦虑', emoji: '😟' },
  3: { text: '平静', emoji: '🙂' },
  4: { text: '兴奋', emoji: '🤩' }
};

window.addEventListener('DOMContentLoaded', () => {
  const slider = document.getElementById('emotionSlider');
  const moodEmoji = document.getElementById('moodEmoji');
  const moodText = document.getElementById('moodText');
  const noteInput = document.getElementById('note');
  const submitBtn = document.getElementById('submitBtn');
  const statusText = document.getElementById('statusText');

  // 初始化显示一次
  updateMoodDisplay(slider.value);

  // 滑动时更新显示
  slider.addEventListener('input', () => {
    updateMoodDisplay(slider.value);
  });

  // 提交按钮点击事件
  submitBtn.addEventListener('click', async () => {
    const moodKey = slider.value;
    const moodInfo = moodMap[moodKey];
    const note = noteInput.value.trim();

    // 简单防抖：提交中禁用按钮
    submitBtn.disabled = true;
    statusText.textContent = '正在提交...';
    statusText.className = 'status-text';

    try {
      const res = await fetch('/api/mood', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          moodKey,
          moodText: moodInfo.text,
          note
        })
      });

      const data = await res.json();

      if (data.ok) {
        statusText.textContent = data.message || '提交成功！';
        statusText.className = 'status-text success';

        // 提交成功后，可以清空备注
        // noteInput.value = '';
      } else {
        statusText.textContent = '提交失败，请稍后再试。';
        statusText.className = 'status-text error';
      }
    } catch (err) {
      console.error(err);
      statusText.textContent = '网络似乎有点问题，请稍后重试。';
      statusText.className = 'status-text error';
    } finally {
      submitBtn.disabled = false;
    }
  });

  // 更新情绪显示的小函数
  function updateMoodDisplay(value) {
    const moodInfo = moodMap[value] || moodMap[3];
    moodEmoji.textContent = moodInfo.emoji;
    moodText.textContent = moodInfo.text;
  }
});
