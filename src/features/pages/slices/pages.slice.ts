import { createSlice } from "@reduxjs/toolkit";

type PageState = {
  isDialogOpen: boolean
}

const initialState: PageState = {
  isDialogOpen: false,
}

const pagesSlice = createSlice({
  name: "pages",
  initialState,
  reducers: {
    openDialog: (state) => {
      state.isDialogOpen = true
    },
    closeDialog: (state) => {
      state.isDialogOpen = false
    },
  }
})


export const { openDialog, closeDialog } = pagesSlice.actions;
export default pagesSlice.reducer
