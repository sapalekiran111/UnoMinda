import { GetListItem, CreateItem, UpdateItem } from '../DAL/Commonfile';

export function GetAllBOMType(WebUrl: string, spHttpClient: any) {
    return getMethod(WebUrl, spHttpClient, "");
}

export function GetBOMTypeByID(WebUrl: string, spHttpClient: any, ID: number) {
    let filter = `ID eq ${ID}`;
    return getMethod(WebUrl, spHttpClient, filter);
}

export function GetActiveBOMType(WebUrl: string, spHttpClient: any) {
    const filter = "(Active eq 1)";
    return getMethod(WebUrl, spHttpClient, filter);
}

async function getMethod(WebUrl: string, spHttpClient: any, filter: string) {
    let option = {
        select: "ID,BOMType,Active",
        expand: "",
        filter: filter,
        top: 5000,
        orderby: "ID desc"
    };

    return await GetListItem(WebUrl, spHttpClient, "Mas_BOMType", option);
}

export function SaveBOMType(WebUrl: string, spHttpClient: any, savedata: any) {
    return CreateItem(WebUrl, spHttpClient, "Mas_BOMType", savedata);
}

export function UpdateBOMType(WebUrl: string, spHttpClient: any, savedata: any, ID: number) {
    return UpdateItem(WebUrl, spHttpClient, "Mas_BOMType", savedata, ID);
}
