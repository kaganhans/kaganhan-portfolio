import axios from 'axios'
export const api = axios.create({ baseURL: 'https://reqres.in/api' })


export async function postHireMe(payload) {
// not: sunum sonunda aktif etmek istersen burası hazır
const res = await api.post('/workintech', payload)
return res.data
}