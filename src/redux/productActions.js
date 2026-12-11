export function setCategories(categories) {
  return { type: "SET_CATEGORIES", payload: categories };
}

export function setProductList(productList) {
  return { type: "SET_PRODUCT_LIST", payload: productList };
}

export function setTotal(total) {
  return { type: "SET_TOTAL", payload: total };
}

export function setLimit(limit) {
  return { type: "SET_LIMIT", payload: limit };
}

export function setOffset(offset) {
  return { type: "SET_OFFSET", payload: offset };
}

export function setFilter(filter) {
  return { type: "SET_FILTER", payload: filter };
}

export function setFetchState(fetchState) {
  return { type: "SET_FETCH_STATE", payload: fetchState };
}
