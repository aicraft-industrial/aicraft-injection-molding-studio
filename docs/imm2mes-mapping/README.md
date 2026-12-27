# IMM2MES offline mapping example

`mapping.json` and `mapping.xml` describe the same small, vendor-neutral mapping
for a read-only MES export. The field names on the target side are example
application fields. This is a template for an integration engineer, not a
connection to a press or a claim of EUROMAP conformance.

The source is the [OPC Foundation IMM2MES 1.01 NodeSet](https://github.com/OPCFoundation/UA-Nodeset/blob/2173932ca3cf71d23488a0c3412e6beb2297683d/PlasticsRubber/IMM2MES/1.01/Opc.Ua.PlasticsRubber.IMM2MES.NodeSet2.xml).
`declarationIdentifier` identifies a declaration in that model's namespace.
It is **not** a server instance NodeId. Resolve namespace URIs and browse the
actual machine's address space before binding any instance. A server may omit
optional variables or expose additional vendor-specific ones.

| Target | Model browse name | Conversion |
| --- | --- | --- |
| machineSerialNumber | SerialNumber | String, preserve leading zeros |
| lastCycleSeconds | LastCycleTime | OPC UA Duration in milliseconds divided by 1000 |
| machineCycleCount | MachineCycleCounter | UInt64 as a decimal string to avoid JavaScript precision loss |

For Arburg, Engel, KraussMaffei, Haitian, Sumitomo or Fanuc, start with the
same template and record the actual controller model, software version,
namespace URIs, browsed instance identifiers and verified units separately.
No vendor-specific addresses have been validated here. Treat absent or bad-quality
values as unavailable, not zero. Check the supplier's documentation and obtain
permission for read access before connecting. This template contains no writes,
credentials, endpoint or machine commands. It does not cover EUROMAP 63.

Run the local checks with Python 3:

```sh
python docs/imm2mes-mapping/verify.py
python docs/imm2mes-mapping/verify.py /path/to/Opc.Ua.PlasticsRubber.IMM2MES.NodeSet2.xml
```

The optional second command also checks the declarations against the pinned
NodeSet. The first command checks the two template formats only.
