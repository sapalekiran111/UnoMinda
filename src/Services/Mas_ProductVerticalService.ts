import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllProductVerticals(WebUrl: string, spHttpClient: any) {
  return getMethod(WebUrl, spHttpClient, "");
}

export function GetProductVerticalByID(WebUrl: string, spHttpClient: any, ID: number) {
  const filter = `ID eq ${ID}`;
  return getMethod(WebUrl, spHttpClient, filter);
}

export function GetActiveProductVerticals(WebUrl: string, spHttpClient: any) {
  const filter = "(Active eq 1)";
  return getMethod(WebUrl, spHttpClient, filter);
}

async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
  const option = {
    select: "ID,ProductVertical,Active",
    expand: "",
    filter: filter,
    top: 5000,
    orderby: "ID desc"
  };

  return await GetListItem(WebUrl, spHttpClient, "Mas_ProductVertical", option);
}

export function SaveProductVertical(WebUrl: string, spHttpClient: any, savedata: any) {
  return CreateItem(WebUrl, spHttpClient, "Mas_ProductVertical", savedata);
}

export function UpdateProductVertical(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
  return UpdateItem(WebUrl, spHttpClient, "Mas_ProductVertical", savedata, ID);
}
