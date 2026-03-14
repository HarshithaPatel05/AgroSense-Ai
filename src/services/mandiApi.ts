export const fetchMandiPrices = async () => {
    const apiKey = import.meta.env.VITE_MANDI_API_KEY;

    const res = await fetch(
        `https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070?api-key=${apiKey}&format=json&limit=50`
    );

    const data = await res.json();

    return data.records;
};
