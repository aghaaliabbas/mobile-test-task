import axios from 'axios';
import {IPData} from '../types';
import { createAsyncThunk } from '@reduxjs/toolkit';

const IP_API_BASE_URL = 'https://ipwho.is';

export const getCurrentIP = async (): Promise<IPData> => {
  try {
    const response = await axios.get<IPData>(`${IP_API_BASE_URL}/`);
    return response.data;
  } catch (error) {
    console.error('Error fetching current IP:', error);
    throw error;
  }
};

export const getIPInfo = async (ip: string): Promise<IPData> => {
  try {
    const response = await axios.get<IPData>(`${IP_API_BASE_URL}/${ip}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching IP info:', error);
    throw error;
  }
};

export const fetchCurrentIp: any = createAsyncThunk(
  'user/fetchCurrentIp',
  async (bucket: any) => {
    const response = await axios.get<IPData>(`${IP_API_BASE_URL}/`);
    return response.data;
  },
);


