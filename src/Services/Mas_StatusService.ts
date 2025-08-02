import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllStatus(WebUrl: string, spHttpClient: any) {
  return getMethod(WebUrl, spHttpClient, "");
}

export function GetStatusByID(WebUrl: string, spHttpClient: any, ID: number) {
  const filter = `ID eq ${ID}`;
  return getMethod(WebUrl, spHttpClient, filter);
}

async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
  const option = {
    select: "ID,StatusName,InternalStatus",
    expand: "",
    filter: filter,
    top: 5000,
    orderby: "ID desc"
  };

  return await GetListItem(WebUrl, spHttpClient, "Mas_Status", option);
}

export function SaveStatus(WebUrl: string, spHttpClient: any, savedata: any) {
  return CreateItem(WebUrl, spHttpClient, "Mas_Status", savedata);
}

export function UpdateStatus(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
  return UpdateItem(WebUrl, spHttpClient, "Mas_Status", savedata, ID);
}
