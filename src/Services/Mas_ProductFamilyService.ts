import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllProductFamilies(WebUrl: string, spHttpClient: any) {
  return getMethod(WebUrl, spHttpClient, "");
}

export function GetProductFamilyByID(WebUrl: string, spHttpClient: any, ID: number) {
  const filter = `ID eq ${ID}`;
  return getMethod(WebUrl, spHttpClient, filter);
}

export function GetActiveProductFamilies(WebUrl: string, spHttpClient: any) {
  const filter = "(Active eq 1)";
  return getMethod(WebUrl, spHttpClient, filter);
}

async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
  const option = {
    select: "ID,ProductFamily,Active",
    expand: "",
    filter: filter,
    top: 5000,
    orderby: "ID desc"
  };

  return await GetListItem(WebUrl, spHttpClient, "Mas_ProductFamily", option);
}

export function SaveProductFamily(WebUrl: string, spHttpClient: any, savedata: any) {
  return CreateItem(WebUrl, spHttpClient, "Mas_ProductFamily", savedata);
}

export function UpdateProductFamily(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
  return UpdateItem(WebUrl, spHttpClient, "Mas_ProductFamily", savedata, ID);
}
