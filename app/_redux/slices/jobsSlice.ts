/* eslint-disable @typescript-eslint/no-explicit-any */
import { PayloadAction, createSlice } from '@reduxjs/toolkit';

interface ISkill {
  _id: string;
  title: string;
  parent: string;
  isActive: boolean;
  createdAt: string;
  __v: number;
}

interface IWorkLocation {
  street: string;
  state: string;
  country: string;
  coordinates: any;
}

interface ICandidate {
  firstName: string;
  lastName: string;
  email: string;
  skills: any[];
  rating: number;
}

export interface IJob {
  _id: string;
  title: string;
  candidatesCount: number;
  perHourCost: number;
  jobDescription: string;
  createdAt: string;
  skills: ISkill[];
  skillsRequired: ISkill[];
  coompanyName: string;
  companyLogo: string;
  workLocation: IWorkLocation;
  candidates: ICandidate[];
  status: string;
}

export interface IMetadata {
  totalJobs: number;
  totalPages: number;
  pageNumber: number;
  pageSize: number;
}

export interface IJobs {
  jobs: IJob[];
  metadata: IMetadata[];
}

const jobsDataSlice = createSlice({
  name: 'jobs',
  initialState: {
    jobs: {} as IJobs,
    loading: false,
    jobStatusUpdate: false,
  },
  reducers: {
    setJobsData(state, action: PayloadAction<object | any>) {
      state.jobs = action?.payload;
      state.jobStatusUpdate = false;
    },
    setLoading(state, action: PayloadAction<object | any>) {
      state.loading = action?.payload;
    },
    setJobStatusUpdate(state, action: PayloadAction<object | any>) {
      state.jobStatusUpdate = action?.payload;
    },
  },
});

export const { setJobsData, setLoading, setJobStatusUpdate } =
  jobsDataSlice.actions;

export default jobsDataSlice.reducer;
