/* eslint-disable @typescript-eslint/no-explicit-any */
import { PayloadAction, createSlice } from "@reduxjs/toolkit";

export interface Invoice {
  _id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  status: string;
  startDate: string;
  endDate: string;
  itemsByDate: ItemByDate;
  totalHoursWorked: number;
  totalWage: number;
  nic: number;
  holidayAndExtras: number;
  fee: number;
  subtotal: number;
  vat: number;
  totalCost: number;
  createdAt: string;
}
interface ItemByDate {
  date: Item[];
}

interface Item {
  candidateId: string;
  candidateFirstName: string;
  candidateLastName: string;
  candidateProfilePhoto: string;
  hoursWorked: number;
  shiftTotal: number;
}

const invoicesDataSlice = createSlice({
  name: "invoices",
  initialState: { invoices: [] as Invoice[], loading: false },
  reducers: {
    setInvoicesData(state, action: PayloadAction<object | any>) {
      state.invoices = action?.payload;
    },
    setInvoicesLoading(state, action: PayloadAction<object | any>) {
      state.loading = action?.payload;
    },
  },
});

export const { setInvoicesData, setInvoicesLoading } =
  invoicesDataSlice.actions;

export default invoicesDataSlice.reducer;
