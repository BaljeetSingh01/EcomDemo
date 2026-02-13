/**
 * Common API helpers – apiget, apipost (EscuelaJS base URL)
 */

import axios, { AxiosRequestConfig } from 'axios';

const BASE_URL = 'https://api.escuelajs.co/api/v1';

export async function apiget<T = unknown>(path: string, config?: AxiosRequestConfig): Promise<T> {
  const { data } = await axios.get<T>(`${BASE_URL}${path}`, config);
  return data;
}

export async function apipost<T = unknown>(path: string, body?: unknown, config?: AxiosRequestConfig): Promise<T> {
  const { data } = await axios.post<T>(`${BASE_URL}${path}`, body, config);
  return data;
}
