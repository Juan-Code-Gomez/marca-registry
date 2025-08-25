import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import * as registroMarcaService from "../../services/registroMarcaService";
import type { 
  RegistroMarca, 
  CreateRegistroMarca, 
  UpdateRegistroMarca,
  CrearPasoUno,
  CrearPasoDos,
  LoadingState,
  PaginatedResponse 
} from "@/types";

export interface RegistroMarcaState extends LoadingState {
  items: RegistroMarca[];
  currentItem: RegistroMarca | null;
  creationFlow: {
    currentStep: number;
    registroId: number | null;
    data: {
      marca?: string;
      titular?: string;
    };
  };
}

const initialState: RegistroMarcaState = {
  items: [],
  currentItem: null,
  loading: false,
  error: null,
  creationFlow: {
    currentStep: 1,
    registroId: null,
    data: {},
  },
};

// Thunks para operaciones asíncronas

// Obtener todos los registros
export const fetchRegistrosMarca = createAsyncThunk<
  PaginatedResponse<RegistroMarca>,
  void,
  { rejectValue: string }
>("registrosMarca/fetchAll", async (_, thunkAPI) => {
  try {
    const data = await registroMarcaService.getRegistrosMarca();
    return data;
  } catch (err: any) {
    return thunkAPI.rejectWithValue(
      err.message || "Error al cargar registros de marca"
    );
  }
});

// Obtener un registro específico
export const fetchRegistroMarca = createAsyncThunk<
  RegistroMarca,
  number,
  { rejectValue: string }
>("registrosMarca/fetchOne", async (id, thunkAPI) => {
  try {
    const data = await registroMarcaService.getRegistroMarca(id);
    return data;
  } catch (err: any) {
    return thunkAPI.rejectWithValue(
      err.message || "Error al cargar registro de marca"
    );
  }
});

// Crear registro completo
export const createRegistroMarca = createAsyncThunk<
  RegistroMarca,
  CreateRegistroMarca,
  { rejectValue: string }
>("registrosMarca/create", async (data, thunkAPI) => {
  try {
    const response = await registroMarcaService.createRegistroMarca(data);
    return response.data;
  } catch (err: any) {
    return thunkAPI.rejectWithValue(
      err.message || "Error al crear registro de marca"
    );
  }
});

// Actualizar registro
export const updateRegistroMarca = createAsyncThunk<
  RegistroMarca,
  { id: number; data: UpdateRegistroMarca },
  { rejectValue: string }
>("registrosMarca/update", async ({ id, data }, thunkAPI) => {
  try {
    const response = await registroMarcaService.updateRegistroMarca(id, data);
    return response.data;
  } catch (err: any) {
    return thunkAPI.rejectWithValue(
      err.message || "Error al actualizar registro de marca"
    );
  }
});

// Eliminar registro
export const deleteRegistroMarca = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>("registrosMarca/delete", async (id, thunkAPI) => {
  try {
    await registroMarcaService.deleteRegistroMarca(id);
    return id;
  } catch (err: any) {
    return thunkAPI.rejectWithValue(
      err.message || "Error al eliminar registro de marca"
    );
  }
});

// Flujo paso a paso - Paso 1
export const crearRegistroPasoUno = createAsyncThunk<
  { registro_id: number; data: { marca: string } },
  CrearPasoUno,
  { rejectValue: string }
>("registrosMarca/createStepOne", async (data, thunkAPI) => {
  try {
    const response = await registroMarcaService.crearRegistroPasoUno(data);
    return response;
  } catch (err: any) {
    return thunkAPI.rejectWithValue(
      err.message || "Error en el paso 1 de creación"
    );
  }
});

// Flujo paso a paso - Paso 2
export const crearRegistroPasoDos = createAsyncThunk<
  { data: { marca: string; titular: string } },
  CrearPasoDos,
  { rejectValue: string }
>("registrosMarca/createStepTwo", async (data, thunkAPI) => {
  try {
    const response = await registroMarcaService.crearRegistroPasoDos(data);
    return response;
  } catch (err: any) {
    return thunkAPI.rejectWithValue(
      err.message || "Error en el paso 2 de creación"
    );
  }
});

// Obtener resumen para paso 3
export const obtenerResumenRegistro = createAsyncThunk<
  RegistroMarca,
  number,
  { rejectValue: string }
>("registrosMarca/getResumen", async (id, thunkAPI) => {
  try {
    const response = await registroMarcaService.obtenerResumenRegistro(id);
    return response.data;
  } catch (err: any) {
    return thunkAPI.rejectWithValue(
      err.message || "Error al obtener resumen"
    );
  }
});

const registroMarcaSlice = createSlice({
  name: "registrosMarca",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentItem: (state) => {
      state.currentItem = null;
    },
    resetCreationFlow: (state) => {
      state.creationFlow = {
        currentStep: 1,
        registroId: null,
        data: {},
      };
    },
    setCreationStep: (state, action: PayloadAction<number>) => {
      state.creationFlow.currentStep = action.payload;
    },
    setCreationData: (state, action: PayloadAction<{ marca?: string; titular?: string }>) => {
      state.creationFlow.data = { ...state.creationFlow.data, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all registros
      .addCase(fetchRegistrosMarca.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRegistrosMarca.fulfilled, (state, action) => {
        console.log(action.payload, '<= fetchRegistrosMarca.fulfilled');

        state.loading = false;
        state.items = action.payload.results;
      })
      .addCase(fetchRegistrosMarca.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Error al cargar registros";
      })

      // Fetch one registro
      .addCase(fetchRegistroMarca.fulfilled, (state, action) => {
        state.currentItem = action.payload;
      })

      // Create registro
      .addCase(createRegistroMarca.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })

      // Update registro
      .addCase(updateRegistroMarca.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index >= 0) {
          state.items[index] = action.payload;
        }
        if (state.currentItem?.id === action.payload.id) {
          state.currentItem = action.payload;
        }
      })

      // Delete registro
      .addCase(deleteRegistroMarca.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
        if (state.currentItem?.id === action.payload) {
          state.currentItem = null;
        }
      })

      // Creation flow - Step 1
      .addCase(crearRegistroPasoUno.fulfilled, (state, action) => {
        state.creationFlow.registroId = action.payload.registro_id;
        state.creationFlow.data.marca = action.payload.data.marca;
        state.creationFlow.currentStep = 2;
      })

      // Creation flow - Step 2
      .addCase(crearRegistroPasoDos.fulfilled, (state, action) => {
        state.creationFlow.data.titular = action.payload.data.titular;
        state.creationFlow.currentStep = 3;
      })

      // Get resumen
      .addCase(obtenerResumenRegistro.fulfilled, (state, action) => {
        state.currentItem = action.payload;
      });
  },
});

export const { 
  clearError, 
  clearCurrentItem, 
  resetCreationFlow, 
  setCreationStep,
  setCreationData 
} = registroMarcaSlice.actions;

export default registroMarcaSlice.reducer;
