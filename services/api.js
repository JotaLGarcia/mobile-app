const API_URL = "https://mocki.io/v1/2d8dfcf0-51ea-4cc3-b981-511ecdb2a1a6"; 
// Coloque aqui a URL da sua API mock

export async function getOrders() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Erro ao buscar dados da API");
    }

    return await response.json();

  } catch (error) {
    console.log("ERRO API:", error);
    throw error;
  }
}
