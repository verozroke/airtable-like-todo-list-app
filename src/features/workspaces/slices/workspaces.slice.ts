import { createSlice } from "@reduxjs/toolkit";

type WorkspaceState = {
  isDialogOpen: boolean
  selectedWorkspace: number
}

const initialState: WorkspaceState = {
  isDialogOpen: false,
  selectedWorkspace: 1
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

    setSelectedWorkspace: (state, action: { payload: number }) => {
      state.selectedWorkspace = action.payload;
    },
  }
})


export const { openDialog, closeDialog, setSelectedWorkspace } = workspacesSlice.actions;
export default workspacesSlice.reducer