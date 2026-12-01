import axios from 'axios'
// No futuro, o ideal é ler o endereço do backend de uma variável no arquivo .env
export const api = axios.create({
    baseURL: 'http://localhost:3000',
})