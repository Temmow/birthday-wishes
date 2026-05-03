// 读取config.json并解析
export async function loadConfig() {
  try {
    const response = await fetch('./config.json');
    if (!response.ok) throw new Error('Config not found');
    return await response.json();
  } catch (error) {
    console.error('Failed to load config:', error);
    return {
      name: '寿星',
      date: new Date().toISOString().split('T')[0],
      message: '生日快乐！',
      musicQuery: 'Happy Birthday',
      backgroundImage: ''
    };
  }
}

// 格式化日期为中文格式
export function formatDate(dateStr) {
  const date = new Date(dateStr);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}年${month}月${day}日`;
}