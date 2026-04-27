
import {createAsyncThunk} from "@reduxjs/toolkit";

export const fetchQuotes = createAsyncThunk(
    'quote/fetch',
    async () => {
        const response = await fetch('https://api.gameofthronesquotes.xyz/v1/random');
        const data = await response.json();
        return data.sentence;
    }

)

// export const fetchQuote = () => {
//     return (dispatch: AppDispatch) => {
//         dispatch(putQuote('Pending...'))
//         fetch('https://api.gameofthronesquotes.xyz/v1/random')
//             .then(response => response.json())
//             .then(data => dispatch(putQuote(data.sentence)))
//             .catch(error => {
//                 console.log(error)
//                 dispatch(putQuote('Failed to fetch quote. Please try again later.'))
//             })
//     }
// }