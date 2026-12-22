import { createSlice } from "@reduxjs/toolkit";

type WorkspaceState = {
  isDialogOpen: boolean
}

const initialState: WorkspaceState = {
  isDialogOpen: false,
}

const workspacesSlice = createSlice({
  name: "workspaces",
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


export const { openDialog, closeDialog } = workspacesSlice.actions;
export default workspacesSlice.reducer
