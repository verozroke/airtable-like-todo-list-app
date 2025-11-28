import { createSlice } from "@reduxjs/toolkit";

type ProjectState = {
  isDialogOpen: boolean
  selectedProject: number
}

const initialState: ProjectState = {
  isDialogOpen: false,
  selectedProject: 1
}

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    openDialog: (state) => {
      state.isDialogOpen = true
    },
    closeDialog: (state) => {
      state.isDialogOpen = false
    },

    setSelectedProject: (state, action: { payload: number }) => {
      state.selectedProject = action.payload;
    },
  }
})


export const { openDialog, closeDialog, setSelectedProject } = projectsSlice.actions;
export default projectsSlice.reducer