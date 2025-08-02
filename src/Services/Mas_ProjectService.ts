import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllProjects(WebUrl: string, spHttpClient: any) {
  return getMethod(WebUrl, spHttpClient, "");
}

export function GetProjectByID(WebUrl: string, spHttpClient: any, ID: number) {
  const filter = `ID eq ${ID}`;
  return getMethod(WebUrl, spHttpClient, filter);
}

export function GetActiveProjects(WebUrl: string, spHttpClient: any) {
  const filter = "(Active eq 1)";
  return getMethod(WebUrl, spHttpClient, filter);
}

async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
  const option = {
    select: "ID,ProjectName,Active",
    expand: "",
    filter: filter,
    top: 5000,
    orderby: "ID desc"
  };

  return await GetListItem(WebUrl, spHttpClient, "Mas_Project", option);
}

export function SaveProject(WebUrl: string, spHttpClient: any, savedata: any) {
  return CreateItem(WebUrl, spHttpClient, "Mas_Project", savedata);
}

export function UpdateProject(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
  return UpdateItem(WebUrl, spHttpClient, "Mas_Project", savedata, ID);
}
