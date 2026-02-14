package abac_demo

import rego.v1

default allow := false

allow if {
    input.action == "delete_file"
    input.subject.role == "dev"
    startswith(input.resource.path, "/tmp/")
}
