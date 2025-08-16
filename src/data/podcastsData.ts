import fs from "fs"
import path from "path"
const filePath = path.join(__dirname, "podcasts.json")
import { PodcastsData } from "../models/podcastModel"


export const podcastsData = async (podcastName?: string) => {


    const dataBruta = fs.readFileSync(filePath, "utf-8")
    let jsonData = JSON.parse(dataBruta)

    if(podcastName){
        jsonData = jsonData.filter(
            (podcast: PodcastsData) => podcast.NomeEp === podcastName);
    }

    return jsonData;


}






