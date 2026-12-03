# Project 4, Week 7: Generate, Publish and Reuse the CDF method

| | Repository | Role |
|---|---|---|
| Methodology | `https://github.com/AbdallaShaker/Concurrent-Design_O` | the CDF method, its generator and the reference study |
| Consumer | `https://github.com/AbdallaShaker/CDF-Example` | an independent satellite study that installs the published method |

The package is `@abdallashaker/cdf-mission-method`, published to the local registry (`http://localhost:4873`) as versions 0.1.0 and 0.1.1.

## 1. Generator: Interface Control Document

| Part | File |
|---|---|
| Spec (SPARQL CONSTRUCT, parameter `path`) | `src/method/oml/cdf.example/method/codegen/icd.oml` → `IcdSpec` |
| Template (Nunjucks) | same file → `IcdTemplate` |
| Config for the reference study | `src/model/oml/cdf.example/codegen/configs.oml` → `icdReference` |

Run it with `oml codegen -c icdReference`. It writes one `build/docs/<System>-ICD.md` for every top-level system in the model.

What the document contains:

- **Summary:** counts of subsystems, parts, interfaces, open ports and unowned elements, plus the total mass with how many parts have a mass.
- **Product breakdown:** one section per subsystem with its owning discipline and its mass total, then a table of its parts. Each part row gives the responsible discipline, the mass and the ports with their directions.
- **Interfaces:** one row per connection, giving the ports, parts and disciplines at both ends, the item it carries, and a coordination status. The status is **Coordinated** when the activities of the two disciplines exchange data, **No recorded exchange** when they don't, **Same discipline** when one team owns both ends, and **Owner missing** when an end has no responsible discipline.
- **Open points:** unconnected ports, elements without an owner, and interfaces that are not coordinated.

**Why it is non-trivial.** The output follows the model's structure. It loops over subsystems → parts → ports, joins connections to their parts and to the responsible disciplines, and checks each pair of disciplines against the exchanges between their activities. It also sums masses with unit conversion.

Generated examples:

- `generated/AgriculturalSatellite-ICD.md`: the reference study, which has no masses entered.
- `generated/NileWQSat-ICD.md`: the consumer's satellite.

## 2. Package and publish

`.oml/settings.yml` packs `src/method`, which is hoisted to the package root. Everything the consumer needs is inside (`evidence/08-archive-listing-0.1.1.txt`, 27 files):

- the vocabularies (`oml/www.modelware.io/sierra/*.oml`, `oml/opencaesar.io/*`);
- the editor and dashboard templates (`md/cdf/**`: requirements, activities, exchanges, decisions, components, mass budget, system dashboard, component pair, component and discipline views);
- the generator (`oml/cdf.example/method/codegen/icd.oml`).

Model data and the generator *configs* stay in the model folder and are not shipped.

| Step | Evidence |
|---|---|
| Pack 0.1.0 and list the archive | `evidence/01-pack.txt`, `02-archive-listing.txt` |
| Dry run, publish, check versions | `03-publish-dry-run.txt`, `04-publish.txt`, `05-registry-versions.txt` |
| Gates before 0.1.1 | `06-method-gates-0.1.1.txt` |
| Pack, list, dry run, publish 0.1.1 | `07`–`10` |
| Registry shows both versions | `11-registry-versions.txt` → `[ '0.1.0', '0.1.1' ]` |

## 3. Independent consumer

`CDF-Example` models a different satellite, a Nile water-quality monitor with 5 subsystems and 8 parts. It:

1. **Declares the dependency** in `.oml/settings.yml` (`"@abdallashaker/cdf-mission-method": "^0.1.1"`) and installs it into `deps/`.
2. **Writes new descriptions** with the method's vocabularies: disciplines and experts, design activities and data exchanges, components with owners, ports and connections, and masses.
3. **Uses the method's editor templates** in `src/md`: the Components, Mass budget and Exchanges editors and the system dashboard. They render from the installed package (`evidence/08-render.txt`, `page-*.png`).
4. **Adds the elements the generator uses:** part masses and a new Magnetorquer part.
5. **Generates the ICD with the installed generator:** `codegen.oml` points at `icd:IcdSpec` in `deps/`, and `oml codegen -c icd` writes `NileWQSat-ICD.md`.

## What the consumer exposed, and the fixes

- **A gate rejected the consumer's data.** The first `oml validate` in the consumer failed: the method's exchanges editor requires an "Exchange purpose" on every exchange. The fix was in the consumer's data (`evidence/03-validation-gate.txt` in the consumer).
- **The method itself had a gap.** In 0.1.0 the ICD showed part masses but no subsystem or system totals, and it left an empty line when a subsystem had no description. The generator was fixed, the version raised to 0.1.1 and republished, and the consumer installed 0.1.1 (`evidence/07-install-0.1.1.txt` in the consumer). The consumer's ICD now shows 6.05 kg in total, with 8 of 8 parts weighed.
