export async function exchangeCurrency(fromCurrency, toCurrency) {
    // Step 1: Check whether both currencies are the same
    if (fromCurrency === toCurrency) {
    return 1; }// No conversion needed if both currencies are the same
    // Step 2: Fetch exchange rate from API
  const response = await fetch(
    `https://api.frankfurter.dev/v2/rate/${fromCurrency}/${toCurrency}`
  );
  // Step 3: Check response.ok
  if (!response.ok) {
    throw new Error(`Error fetching exchange rate: ${response.statusText}`);
  }
  // Step 4: Convert response into JSON
  const data = await response.json();
  // Step 5: Return the exchange rate
    return data.rate;

}



