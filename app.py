#!/usr/bin/env python3
"""Command line entry point.

Inventory and Sales Management System
By Abdalmahmoud Adil Alnoor Suliman (عبدالمحمود عادل النور سليمان)
"""
import argparse, json
from inventory_sales.server import serve
from inventory_sales.service import Store

def main():
    parser = argparse.ArgumentParser(description="Inventory and Sales Management System by Abdalmahmoud Adil Alnoor Suliman")
    sub = parser.add_subparsers(dest="command")
    serve_cmd = sub.add_parser("serve", help="Run the API and web app")
    serve_cmd.add_argument("--host", default="127.0.0.1")
    serve_cmd.add_argument("--port", type=int, default=8095)
    serve_cmd.add_argument("--db", default="data/store.db")
    for name in ("seed", "dashboard", "low-stock", "reports"):
        cmd = sub.add_parser(name)
        cmd.add_argument("--db", default="data/store.db")
    args = parser.parse_args()
    if args.command in (None, "serve"):
        serve(getattr(args, "host", "127.0.0.1"), getattr(args, "port", 8095), getattr(args, "db", "data/store.db"))
    elif args.command == "seed":
        Store(args.db); print("Demo database ready at", args.db)
    elif args.command == "dashboard":
        print(json.dumps(Store(args.db).dashboard(), indent=2, ensure_ascii=False))
    elif args.command == "low-stock":
        print(json.dumps(Store(args.db).low_stock(), indent=2, ensure_ascii=False))
    elif args.command == "reports":
        print(json.dumps(Store(args.db).reports(), indent=2, ensure_ascii=False))

if __name__ == "__main__":
    main()
