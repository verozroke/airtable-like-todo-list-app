import { createSlice } from "@reduxjs/toolkit";

type ProjectState = {
  isDialogOpen: boolean
  /** Project the "Create page" dialog adds a page to. */
  selectedProject: number | null
}

const initialState: ProjectState = {
  isDialogOpen: false,
  selectedProject: null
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
