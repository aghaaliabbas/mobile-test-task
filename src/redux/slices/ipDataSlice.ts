import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ImageItem, IPData } from '../../types';
import { fetchCurrentIp } from '../../services/ipService';

interface IPDataState {
  ipData: IPData | null;
  profileIpData: IPData | null;
  selectedImage: ImageItem | null;
}

const initialState: IPDataState = {
  ipData: null,
  profileIpData: null,
  selectedImage:null
};

const ipDataSlice = createSlice({
  name: 'ipData',
  initialState,
  reducers: {
    setIpData: (state, action: PayloadAction<IPData | null>) => {
      state.ipData = action.payload;
    },
    clearIpData: state => {
      state.ipData = null;
    },
    setSelectedImage: (state, action: PayloadAction<ImageItem | null>) => {
      state.selectedImage = action.payload;
    },
    clearSelectedImage: state => {
      state.selectedImage = null;
    },
  },
  extraReducers: builder => {
    builder.addCase(fetchCurrentIp.fulfilled, (state, action) => {
      state.profileIpData = action.payload;
      if(!state.ipData){
        state.ipData = action.payload;
      }
    });
  },
});

export const { setIpData, clearIpData, setSelectedImage,clearSelectedImage } = ipDataSlice.actions;
export default ipDataSlice.reducer;


