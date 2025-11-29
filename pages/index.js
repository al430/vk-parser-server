export default function Home() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>VK Parser Server</h1>
      <p>✅ Сервер успешно развернут на Vercel!</p>
      <p>Используйте эндпоинт: <code>/api/vk-posts</code></p>
      <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f0f0f0', borderRadius: '5px' }}>
        <h3>Пример запроса:</h3>
        <code>
          {`https://your-project.vercel.app/api/vk-posts?owner_id=-234266812&count=5`}
        </code>
      </div>
    </div>
  );
}