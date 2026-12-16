from fastapi import FastAPI, Depends, HTTPException, Query
from database import get_db

import json
import subprocess
from pathlib import Path

app = FastAPI(
    title="Tourist Place Search and Ranking System",
    description="Engine 3 Backend API",
    version="1.0"
)

def rank_places_with_javascript(places, keyword=""):
    script_path = Path(__file__).with_name("rankEngine_api.js")

    try:
        result = subprocess.run(
            ["node", str(script_path)],
            input=json.dumps({
    "places": places,
    "keyword": keyword
}, default=float),
            capture_output=True,
            text=True,
            check=True
        )

        return json.loads(result.stdout)

    except subprocess.CalledProcessError as e:
        raise HTTPException(
            status_code=500,
            detail="Ranking engine failed: " + e.stderr
        )

    except json.JSONDecodeError:
        raise HTTPException(
            status_code=500,
            detail="Invalid response from ranking engine"
        )


@app.get("/")
def home():
    return {
        "message": "Tourist Place Search and Ranking System Backend is Running"
    }


@app.get("/health/db")
def check_database(db=Depends(get_db)):
    cursor = db.cursor()

    try:
        cursor.execute("SELECT 1")
        result = cursor.fetchone()

        return {
            "message": "MySQL Connected Successfully",
            "result": result[0]
        }

    finally:
        cursor.close()
        

@app.get("/places")

def get_places(db=Depends(get_db)):

    cursor = db.cursor(dictionary=True)

    try:

        cursor.execute("SELECT * FROM tourist_places")

        return cursor.fetchall()

    except Exception as e:

        raise HTTPException(status_code=500, detail=str(e))

    finally:

        cursor.close()

@app.get("/categories")

def get_categories(db=Depends(get_db)):

    cursor = db.cursor(dictionary=True)

    try:

        cursor.execute("SELECT * FROM categories")

        return cursor.fetchall()

    except Exception as e:

        raise HTTPException(status_code=500, detail=str(e))

    finally:

        cursor.close()

@app.get("/search")
def search_places(
    keyword: str = Query(default=""),
    location: str = Query(default=""),
    category_id: int = Query(default=None, ge=1),
    min_rating: float = Query(default=None, ge=0, le=5),
    max_budget: float = Query(default=None, ge=0),
    db=Depends(get_db)
):
    cursor = db.cursor(dictionary=True)

    try:
        # Check whether category exists
        if category_id is not None:
            cursor.execute(
                "SELECT category_id FROM categories WHERE category_id = %s",
                (category_id,)
            )

            if cursor.fetchone() is None:
                raise HTTPException(
                    status_code=404,
                    detail="Category ID not found"
                )

        # Main search query
        query = """
            SELECT
                tp.place_id AS id,
                tp.place_name AS name,
                tp.location AS region,
                c.category_name AS category,
                tp.rating,
                tp.estimated_budget AS budget,
                tp.recommended_duration,
                tp.state
            FROM tourist_places tp
            LEFT JOIN categories c
                ON tp.category_id = c.category_id
            WHERE 1=1
        """

        values = []

        if keyword:
            query += " AND (tp.place_name LIKE %s OR tp.location LIKE %s)"
            values.extend([f"%{keyword}%", f"%{keyword}%"])

        if location:
            query += " AND tp.location LIKE %s"
            values.append(f"%{location}%")

        if category_id is not None:
            query += " AND tp.category_id = %s"
            values.append(category_id)

        if min_rating is not None:
            query += " AND tp.rating >= %s"
            values.append(min_rating)

        if max_budget is not None:
            query += " AND tp.estimated_budget <= %s"
            values.append(max_budget)

        cursor.execute(query, values)
        places = cursor.fetchall()

        ranked_places = rank_places_with_javascript(
            places,
            keyword
        )

        return ranked_places

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

    finally:
        cursor.close()