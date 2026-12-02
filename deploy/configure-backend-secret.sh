#!/usr/bin/env bash
set -euo pipefail
context='arn:aws:eks:ap-southeast-2:539940897583:cluster/packers-movers-eks'
kubectl --context "$context" get namespace packers-movers >/dev/null
python3 - <<'PY' | kubectl --context "$context" apply --server-side --field-manager=packers-movers-setup -f -
import getpass
import json
import sys

def private_value(prompt):
    value = getpass.getpass(prompt)
    if not value:
        sys.exit("A value is required.")
    return value

import base64
values = {
    "DB_NAME": "pack_move_db",
    "DB_USER": "admin",
    "DB_HOST": "packers-movers-mysql.cp8w86wckw0n.ap-southeast-2.rds.amazonaws.com",
    "DB_PORT": "3306",
    "DB_PASSWORD": private_value("Current rotated Sydney RDS password: "),
    "SECRET_KEY": private_value("Stable Django signing key from your password manager: "),
}
print(json.dumps({
    "apiVersion": "v1", "kind": "Secret", "type": "Opaque",
    "metadata": {"name": "backend-secret", "namespace": "packers-movers"},
    "data": {key: base64.b64encode(value.encode()).decode() for key, value in values.items()},
}))
PY
