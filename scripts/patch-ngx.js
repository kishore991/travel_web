const fs = require('fs');
const path = require('path');

const getterSetterPatch = `
    get phoneNumber() {
        return this._phoneNumber || '';
    }
    set phoneNumber(val) {
        if (val && typeof val === 'object') {
            this._phoneNumber = val.number || val.nationalNumber || val.internationalNumber || val.e164Number || '';
            if (val.countryCode && this.allCountries) {
                const country = this.allCountries.find(c => c.iso2.toLowerCase() === val.countryCode.toLowerCase());
                if (country) {
                    this.selectedCountry = country;
                }
            }
        } else if (typeof val === 'string') {
            this._phoneNumber = (val === '[object Object]' || val === 'undefined') ? '' : val;
        } else {
            this._phoneNumber = '';
        }
    }
`;

function patchFile(filePath, isFesm) {
  if (!fs.existsSync(filePath)) return;
  let content = fs.readFileSync(filePath, 'utf8');

  // 1. Fix BsDropdownModule.forRoot()
  content = content.replace(
    /const dropdownModuleForRoot = BsDropdownModule\.forRoot\(\);/g,
    'const dropdownModuleForRoot = typeof BsDropdownModule.forRoot === "function" ? BsDropdownModule.forRoot() : { ngModule: BsDropdownModule, providers: [] };'
  );
  content = content.replace(
    /export const dropdownModuleForRoot = BsDropdownModule\.forRoot\(\);/g,
    'export const dropdownModuleForRoot = typeof BsDropdownModule.forRoot === "function" ? BsDropdownModule.forRoot() : { ngModule: BsDropdownModule, providers: [] };'
  );

  // 2. Add getter/setter for phoneNumber if not already added
  if (!content.includes('get phoneNumber()')) {
    // Insert getter/setter before writeValue or onPhoneNumberChange
    if (content.includes('writeValue(obj) {')) {
      content = content.replace('writeValue(obj) {', `${getterSetterPatch}\n    writeValue(obj) {`);
    } else if (content.includes('writeValue(value) {')) {
      content = content.replace('writeValue(value) {', `${getterSetterPatch}\n    writeValue(value) {`);
    }
  }

  // 3. Replace constructor initialization this.phoneNumber = ''; with this._phoneNumber = '';
  content = content.replace(/this\.phoneNumber = '';/g, 'this._phoneNumber = "";');

  // 4. Ensure writeValue safely handles object or string and never sets [object Object]
  const writeValuePatched = `writeValue(obj) {
        if (obj === undefined) {
            this.init();
        }
        this.phoneNumber = obj;
        setTimeout(() => {
            this.onPhoneNumberChange();
        }, 1);
    }`;

  // If writeValue exists, make sure it assigns through the setter
  content = content.replace(/writeValue\(obj\)\s*\{[\s\S]*?setTimeout\(\(\)\s*=>\s*\{\s*this\.onPhoneNumberChange\(\);\s*\}\s*,\s*1\);?\s*\}/, writeValuePatched);

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Successfully patched: ${filePath}`);
}

// 1. Patch ngx-intl-tel-input fesm2022
patchFile(path.join(__dirname, '..', 'node_modules', 'ngx-intl-tel-input', 'fesm2022', 'ngx-intl-tel-input.mjs'), true);

// 2. Patch ngx-intl-tel-input esm2022 component
patchFile(path.join(__dirname, '..', 'node_modules', 'ngx-intl-tel-input', 'esm2022', 'lib', 'ngx-intl-tel-input.component.mjs'), false);

// 3. Patch ngx-intl-tel-input esm2022 module
const intlTelEsmModPath = path.join(__dirname, '..', 'node_modules', 'ngx-intl-tel-input', 'esm2022', 'lib', 'ngx-intl-tel-input.module.mjs');
if (fs.existsSync(intlTelEsmModPath)) {
  let content = fs.readFileSync(intlTelEsmModPath, 'utf8');
  content = content.replace(
    /export const dropdownModuleForRoot = BsDropdownModule\.forRoot\(\);/g,
    'export const dropdownModuleForRoot = typeof BsDropdownModule.forRoot === "function" ? BsDropdownModule.forRoot() : { ngModule: BsDropdownModule, providers: [] };'
  );
  fs.writeFileSync(intlTelEsmModPath, content, 'utf8');
  console.log('Successfully patched ngx-intl-tel-input esm2022 module');
}

// 4. Patch ngx-bootstrap dropdown fesm2022
const bsDropdownPath = path.join(__dirname, '..', 'node_modules', 'ngx-bootstrap', 'dropdown', 'fesm2022', 'ngx-bootstrap-dropdown.mjs');
if (fs.existsSync(bsDropdownPath)) {
  let content = fs.readFileSync(bsDropdownPath, 'utf8');
  if (!content.includes('static forRoot()')) {
    content = content.replace(
      'class BsDropdownModule {',
      'class BsDropdownModule {\n    static forRoot() { return { ngModule: BsDropdownModule, providers: [] }; }'
    );
    fs.writeFileSync(bsDropdownPath, content, 'utf8');
    console.log('Successfully patched ngx-bootstrap-dropdown.mjs');
  }
}
