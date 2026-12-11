import { applyMiddleware, combineReducers, legacy_createStore } from "redux";
import { thunk } from "redux-thunk";
import { logger } from "redux-logger";
import clientReducer from "./clientReducer.js";
import productReducer from "./productReducer.js";
import shoppingCartReducer from "./shoppingCartReducer.js";

const rootReducer = combineReducers({
  client: clientReducer,
  product: productReducer,
  shoppingCart: shoppingCartReducer,
});
const middleware = import.meta.env.DEV ? [thunk, logger] : [thunk];

export const store = legacy_createStore(rootReducer, applyMiddleware(...middleware));
