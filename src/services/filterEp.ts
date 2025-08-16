import { podcastsData } from "../data/podcastsData";    
export const filterEp = async (name: string) => {
    const data = await podcastsData(name);
    
    return data;
}