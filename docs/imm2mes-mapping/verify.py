"""Check the offline JSON/XML templates, optionally against a local NodeSet."""
import json
import sys
from pathlib import Path
import xml.etree.ElementTree as ET

here = Path(__file__).resolve().parent
mapping = json.loads((here / 'mapping.json').read_text(encoding='utf-8'))
root = ET.parse(here / 'mapping.xml').getroot()
xml_mapping = {child.tag: child.text for child in root if child.tag != 'fields'}
xml_mapping['fields'] = [dict((c.tag, c.text) for c in field)
                         for field in root.find('fields')]
assert mapping == xml_mapping, 'JSON and XML differ'
fields = mapping['fields']
assert len({f['target'] for f in fields}) == len(fields), 'duplicate target'
assert all(f['conversion'] in {'string', 'durationMsToSeconds', 'uint64DecimalString'}
           for f in fields), 'unknown conversion'
if len(sys.argv) > 2:
    raise SystemExit('usage: verify.py [NodeSet2.xml]')
if len(sys.argv) == 2:
    model = ET.parse(sys.argv[1]).getroot()
    uris = ['http://opcfoundation.org/UA/'] + [
        e.text for group in model if group.tag.endswith('NamespaceUris') for e in group]
    models = [e for group in model if group.tag.endswith('Models') for e in group]
    assert any(e.get('ModelUri') == mapping['modelUri'] and
               e.get('Version') == mapping['modelVersion'] for e in models), 'wrong model'
    nodes = {e.get('NodeId'): e for e in model if e.get('NodeId')}
    model_index = uris.index(mapping['modelUri'])
    for field in fields:
        node = nodes[f"ns={model_index};{field['declarationIdentifier']}"]
        browse = node.get('BrowseName', '')
        prefix, name = browse.split(':', 1) if ':' in browse else ('0', browse)
        assert name == field['browseName'], field['target']
        assert uris[int(prefix)] == field['browseNamespaceUri'], field['target']
        assert node.tag.endswith('UAVariable'), field['target']
print('Templates match' + ('; model declarations match' if len(sys.argv) == 2 else ''))
