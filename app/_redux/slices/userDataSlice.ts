/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface IUser {
  companyLogo: any;
  _id: any;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  rating: string;
  cv: string;
  profilePicture: string;
  password?: string | Promise<string> | void | undefined;
  verificationCode?: string | Promise<string> | void | undefined;
  isVerified: boolean;
  isActive: boolean;
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    coordinates: {
      type: string; // Assuming we're using GeoJSON format for coordinates
      coordinates: [number, number]; // [longitude, latitude]
    };
  };
  workExperience?: {
    title: string;
    years: number;
    months: number;
  };
  skills?: string[];
  documents?: {
    title: string;
    name: string;
    link: string;
  }[];
  createdAt: Date;
  company: any;
  mandateId?: string;
  mandateStatus?: string;
  billingRequestId?: string;
  billingRequestIdStatus?: string;
  deviceToken?: string[];
}

const userDataSlice = createSlice({
  name: 'user',
  initialState: {
    user: {} as IUser,
    loading: false,
  },
  reducers: {
    setAuthenticatedUserData(state, action: PayloadAction<object | any>) {
      state.user = action?.payload;
    },
    setUserLoading(state, action: PayloadAction<object | any>) {
      state.loading = action?.payload ?? false;
    },
  },
});

export const { setAuthenticatedUserData, setUserLoading } =
  userDataSlice.actions;

export default userDataSlice.reducer;
