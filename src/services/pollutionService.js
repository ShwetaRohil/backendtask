import axios from "axios";
import { isValidCity } from "../utils/validator.js";
import { getWikiDescription } from "./wikiService.js";

const BASE_URL = "https://be-recruitment-task.onrender.com";

export async function getCities(country,page,limit) {

    const creds = { username: "testuser", password: "testpass" }
   
   const tokenData = await axios.post(`${BASE_URL}/auth/login`,creds)
   const token = tokenData.data.token

    const response = await axios.get("https://be-recruitment-task.onrender.com/pollution", {
      params: {
        country: country,
        page: page,
        limit: limit
      },
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${token}`
      }
    });


  const data = response.data

  const validCities = data.results.filter(item => isValidCity((item.name).trim().toLowerCase()));

  for(let i =0;i<validCities.length;i++){
    validCities[i].description = await getWikiDescription(validCities[i].name)
  }


  const finalResponse = {
    country :country,
    page:data.meta.page,
    limit:data.meta.limit,
    total: validCities.length,
    cities: validCities,
  }


  return finalResponse;
}

