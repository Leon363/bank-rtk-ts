import {createSlice} from "@reduxjs/toolkit";
import {fetchQuotes} from "../api/quoteActions.ts";

const quoteSlice = createSlice({
    name: "quote",
    initialState: ' Winter is coming...',
    reducers: { },
    extraReducers:(builder) => {
        builder
            .addCase(fetchQuotes.pending, () => 'Pending' )
            .addCase(fetchQuotes.rejected, () => 'Failed to fetch')
            .addCase(fetchQuotes.fulfilled, (_state, action)=> action.payload)
    }
})


export default quoteSlice.reducer;