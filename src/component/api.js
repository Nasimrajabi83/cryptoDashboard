export const getCryptoPrices = async () => {
    try {
      const res = await fetch(
        '/api/simple/price?ids=bitcoin,ethereum&vs_currencies=usd&include_24hr_change=true'
      );
      const data = await res.json();
      return data;
    } catch (err) {
      console.error("Error fetching prices:", err);
      return null;
    }
  };