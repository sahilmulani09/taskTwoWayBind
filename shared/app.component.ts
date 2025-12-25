import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-com",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"],
})
export class ProductComponent implements OnInit {

  isFormValid: boolean = false;
  searchValue: string = "";

  ngOnInit(): void {
    setTimeout(() => {
      this.isFormValid = true;
    }, 3000);
  }

  onSearch(ele: HTMLInputElement): void {
    console.log(ele.value);
    this.searchValue = ele.value;
  }
}
