export async function POST(request) {
  try {
    const body = await request.json(); // parses information to send to through API

    // const API_URL = "{{URL}}/api/v2/digital/issue";
    // const API_KEY = process.env.API_KEY;
    // const SIGNATURE = SIGNATURE; // [api_key]-POST-digital-issue-[client_request_id]-amazon-[utc_timestamp] -> hashed
    // const TIMESTAMP = new Date().toISOString();

    const res = await fetch(API_URL, { 
      // waits to be called from front-end

      method: "POST",
      // headers: {  
      //   // encodes the headers from tillo docs
        
      //   "Content-Type": "application/json; charset=utf-8",
      //   Accept: "application/json",
      //   "API-Key": API_KEY,
      //   Signature: SIGNATURE,
      //   Timestamp: TIMESTAMP,
      // },
      // body: JSON.stringify(body), // convert to json string
      
    });

    const data = await res.json();

    return Response.json(data, { status: res.status });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Request failed" }, { status: 500 });
  }
}
