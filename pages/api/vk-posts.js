import axios from 'axios';
import Cors from 'cors';

// Инициализация CORS middleware
const cors = Cors({
  methods: ['GET', 'POST'],
  origin: '*', // Разрешаем все origins (можно ограничить конкретными доменами)
});

// Helper middleware для обработки CORS
function runMiddleware(req, res, fn) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result) => {
      if (result instanceof Error) {
        return reject(result);
      }
      return resolve(result);
    });
  });
}

export default async function handler(req, res) {
  // Применяем CORS middleware
  await runMiddleware(req, res, cors);

  try {
    // Получаем параметры из запроса
    const { 
      owner_id = '-234266812', 
      access_token = process.env.VK_ACCESS_TOKEN,
      count = 5,
      filter = 'owner',
      v = '5.199'
    } = req.query;

    // Проверяем наличие access token
    if (!access_token) {
      return res.status(401).json({
        error: {
          error_code: 401,
          error_msg: 'VK access token is required'
        }
      });
    }

    // Формируем URL для запроса к VK API
    const apiUrl = 'https://api.vk.com/method/wall.get';
    const params = {
      owner_id,
      access_token,
      count: parseInt(count),
      filter,
      v,
      extended: 0
    };

    // Выполняем запрос к VK API
    const response = await axios.get(apiUrl, { params });
    const data = response.data;

    // Проверяем наличие ошибок в ответе VK API
    if (data.error) {
      return res.status(400).json({
        error: {
          error_code: data.error.error_code,
          error_msg: data.error.error_msg
        }
      });
    }

    // Если всё успешно, возвращаем данные
    res.status(200).json(data.response);

  } catch (error) {
    console.error('Server error:', error);
    
    // Обработка ошибок сети и других исключений
    if (error.response) {
      // Ошибка от VK API
      res.status(error.response.status).json({
        error: {
          error_code: error.response.data?.error?.error_code || 500,
          error_msg: error.response.data?.error?.error_msg || 'Internal server error'
        }
      });
    } else if (error.request) {
      // Ошибка запроса (нет ответа)
      res.status(504).json({
        error: {
          error_code: 504,
          error_msg: 'Gateway timeout - VK API is not responding'
        }
      });
    } else {
      // Ошибка в коде
      res.status(500).json({
        error: {
          error_code: 500,
          error_msg: 'Internal server error'
        }
      });
    }
  }
}