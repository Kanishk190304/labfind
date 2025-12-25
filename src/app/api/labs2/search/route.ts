import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = (searchParams.get("q") || "").trim();

  try {
    const connection = await pool.getConnection();
    try {
      // Build search query - search in lab_name OR subgroupname
      let sqlQuery = `
        SELECT DISTINCT
          id,
          lab_name,
          address,
          city,
          state,
          pincode,
          phone,
          email,
          subgroupname
        FROM labs2
        WHERE 1=1
      `;
      
      const params: string[] = [];

      if (query) {
        // Search in lab_name OR subgroupname
        sqlQuery += ` AND (
          lab_name LIKE ? 
          OR subgroupname LIKE ?
        )`;
        const searchPattern = `%${query}%`;
        params.push(searchPattern, searchPattern);
      }

      sqlQuery += ` ORDER BY lab_name ASC LIMIT 25`;

      const [rows] = await connection.query(sqlQuery, params);

      // Map results to expected format
      const labs = (rows as any[]).map((row) => ({
        id: row.id,
        lab_name: row.lab_name || "",
        address: row.address || "",
        city: row.city || "",
        state: row.state || "",
        pincode: row.pincode || "",
        phone: row.phone || "",
        email: row.email || "",
        subgroupname: row.subgroupname || "", // Include subgroupname in response
      }));

      return NextResponse.json({ labs });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error("[labs2/search] Error:", error);
    return NextResponse.json(
      { error: "Failed to search labs" },
      { status: 500 },
    );
  }
}


