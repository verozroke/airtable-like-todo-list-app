import { createSlice } from "@reduxjs/toolkit";

type PageState = {
  isDialogOpen: boolean
  selectedPage: number
}

const initialState: PageState = {
  isDialogOpen: false,
  selectedPage: 1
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

    setSelectedPage: (state, action: { payload: number }) => {
      state.selectedPage = action.payload;
    },
  }
})


export const { openDialog, closeDialog, setSelectedPage } = pagesSlice.actions;
export default pagesSlice.reducer