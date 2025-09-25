import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
tree:any = {
  "a": ["b", "c"],
  "b": ["d", "e"],
  "c": ["f", "g"],
  "e": ["h", "i"],
  "f": ["j", "k"]
  };
  newTree:any = {};
  map: Map<string,boolean> = new Map();
  constructor() {
    const visitedObject: any = {};
    for (let x in this.tree) {
      this.map.set(x, false);
      for (let y = 0; y < this.tree[x].length; y++) {
        this.map.set(this.tree[x][y], false);
      }
    }
    for (var x in this.tree) {
      if(!this.map.get(x))
      this.newTree[x] = {};
      for (var y = 0; y < this.tree[x].length; y++) {
        if (this.tree.hasOwnProperty(this.tree[x][y]) && !this.map.get(this.tree[x][y])) {
          this.map.set(this.tree[x][y], true);
          this.newTree[x][this.tree[x][y]] = this.depthFirstSearch(this.tree[this.tree[x][y]]);
        } else if (!this.map.get(this.tree[x][y])) {
          this.map.set(this.tree[x][y], true);
          this.newTree[x][this.tree[x][y]] = this.tree[x][y];
        }
      }
    }
    console.log(Object.keys(this.newTree));

  }
  depthFirstSearch(child:any) {
    let tempObj:any = {};
    for (let x = 0; x < child.length; x++) {
      if (this.tree.hasOwnProperty(child[x]) && !this.map.get(child[x])) {
        this.map.set(child[x], true);
        tempObj[child[x]] = this.depthFirstSearch(this.tree[child[x]]);
      } else if (!this.map.get(child[x])) {
        tempObj[child[x]] = child[x];
        this.map.set(child[x], true);
      }
    }
    return tempObj;
  }
  getTreeKeys() {
    return Object.keys(this.newTree);
  }
  getDynamicKeys(obj:any){
    return Object.keys(obj);
  }
  getObjectType(obj: any) {
    return typeof obj;
  }

  title = 'AngularAssignment';
}
