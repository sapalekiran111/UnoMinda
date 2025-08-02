import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllCurrency(WebUrl: string, spHttpClient: any) {
  return getMethod(WebUrl, spHttpClient, "");
}

export function GetCurrencyByID(WebUrl: string, spHttpClient: any, ID: number) {
  const filter = `ID eq ${ID}`;
  return getMethod(WebUrl, spHttpClient, filter);
}

export function GetActiveCurrency(WebUrl: string, spHttpClient: any) {
  const filter = "(Active eq 1)";
  return getMethod(WebUrl, spHttpClient, filter);
}

async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
  let option = {
    select: "ID,CurrencyName,Active",
    expand: "",
    filter: filter,
    top: 5000,
    orderby: "ID desc"
  };

  return await GetListItem(WebUrl, spHttpClient, "Mas_Currency", option);
}

export function SaveCurrency(WebUrl: string, spHttpClient: any, savedata: any) {
  return CreateItem(WebUrl, spHttpClient, "Mas_Currency", savedata);
}

export function UpdateCurrency(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
  return UpdateItem(WebUrl, spHttpClient, "Mas_Currency", savedata, ID);
}
